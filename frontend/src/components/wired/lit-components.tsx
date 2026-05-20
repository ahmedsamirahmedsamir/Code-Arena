import * as React from 'react'
import { createComponent } from '@lit-labs/react'
import { WiredButton as WiredButtonElement } from 'wired-elements/lib/wired-button.js'
import { WiredIconButton as WiredIconButtonElement } from 'wired-elements/lib/wired-icon-button.js'
import { WiredSearchInput as WiredSearchInputElement } from 'wired-elements/lib/wired-search-input.js'

type CustomElementClass = { new (): HTMLElement }

/** Local wrappers so createComponent uses the app's React (wired-elements-react pins React 17). */
export const WiredButton = createComponent({
  react: React,
  tagName: 'wired-button',
  elementClass: WiredButtonElement as CustomElementClass,
  events: { onClick: 'click' },
})

export const WiredIconButton = createComponent({
  react: React,
  tagName: 'wired-icon-button',
  elementClass: WiredIconButtonElement as CustomElementClass,
  events: { onClick: 'click' },
})

export const WiredSearchInput = createComponent({
  react: React,
  tagName: 'wired-search-input',
  elementClass: WiredSearchInputElement as unknown as CustomElementClass,
  events: { onChange: 'input', onchange: 'input' },
})
