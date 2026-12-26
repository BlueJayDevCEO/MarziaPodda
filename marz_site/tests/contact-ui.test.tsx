import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import React, { act } from 'react';
import Contact from '../components/Contact';

test('appointment request opens native mail with chosen details and a usable manual fallback without leaking details to webmail URLs', async () => {
  const dom = new JSDOM('<div id="root"></div>', { url: 'https://poddapsychotherapy.com/' });
  Object.assign(globalThis, { window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true });
  const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const copied: string[] = [];
  let clipboardAvailable = true;
  Object.defineProperty(globalThis, 'navigator', { configurable:true, value:{ userAgent:dom.window.navigator.userAgent, clipboard:{writeText: async (value:string)=>{ if(!clipboardAvailable) throw new Error('Denied'); copied.push(value); }}}});
  Object.defineProperty(dom.window, 'isSecureContext', {value:true});
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(document.getElementById('root')!);
  const drafts: string[] = [];
  dom.window.HTMLAnchorElement.prototype.click = function () { assert.equal(this.isConnected, true); drafts.push(this.href); };
  try {
    await act(async () => { root.render(<Contact />); });
    assert.equal(document.querySelector('#message'), null);
    assert.equal(document.querySelector('#email'), null);
    assert.match(document.querySelector('form h3')!.textContent!, /request a session/i);
    const form = document.querySelector('form')!;
    const submit = async () => act(async () => { form.dispatchEvent(new dom.window.SubmitEvent('submit', { bubbles: true, cancelable: true })); });
    const clickCopy = async () => act(async () => { document.querySelector<HTMLButtonElement>('button[type="button"]')!.click(); });
    assert.equal(drafts.length, 0);
    await submit();
    assert.equal(drafts.length,1);
    assert.match(drafts[0],/^mailto:poddapsychotherapy@gmail\.com\?/);
    assert.match(new URL(drafts[0]).searchParams.get('body')!,/Free 15-minute introductory call/);
    assert.match(document.querySelector('[role="status"]')!.textContent!,/press Send/i);
    assert.doesNotMatch(document.querySelector('[role="status"]')!.textContent!,/has been sent|booking confirmed/i);
    await act(async () => {
      for (const [id, value] of Object.entries({appointment:'Assessment session',format:'In person (London N19)',availability:'Weekday afternoons'})) {
        const field = document.getElementById(id)! as HTMLSelectElement;
        field.value = value;
        field.dispatchEvent(new dom.window.Event('change', { bubbles:true }));
      }
      const name = document.querySelector<HTMLInputElement>('#name')!;
      Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value')!.set!.call(name,'A & B + Example');
      name.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
    });
    await submit();
    assert.equal(drafts.length,2);
    const draft = new URL(drafts.at(-1)!);
    assert.equal(draft.protocol,'mailto:');
    const body = draft.searchParams.get('body')!;
    assert.match(body,/Assessment session/);
    assert.match(body,/In person \(London N19\)/);
    assert.match(body,/Weekday afternoons/);
    assert.match(body,/A & B \+ Example/);
    assert.equal(document.querySelector<HTMLInputElement>('#name')!.value,'A & B + Example');
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')) {
      const url = new URL(a.href);
      assert.ok(['mail.google.com','outlook.live.com'].includes(url.hostname));
      assert.equal(url.searchParams.get('to'),'poddapsychotherapy@gmail.com');
      assert.equal(url.searchParams.has('body'),false);
      assert.equal(a.rel,'noopener noreferrer');
      assert.ok(!decodeURIComponent(a.href).includes('A & B'));
    }
    await clickCopy();
    assert.equal(copied[0],body);
    assert.match(document.querySelector('[role="status"]')!.textContent!,/Request copied/i);
    assert.equal((document.querySelector('#request-copy') as HTMLTextAreaElement).value,body.replace(/\r\n/g,'\n'));
    clipboardAvailable=false;
    await clickCopy();
    assert.match(document.querySelector('[role="status"]')!.textContent!,/Select and copy/i);
    assert.equal((document.querySelector('#request-copy') as HTMLTextAreaElement).value,body.replace(/\r\n/g,'\n'));
    assert.equal(drafts.length,2);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    if(originalNavigator)Object.defineProperty(globalThis,'navigator',originalNavigator);
  }
});
