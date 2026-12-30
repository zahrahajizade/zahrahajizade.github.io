'use client';

import {
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from 'react';

type Props = ComponentPropsWithoutRef<'a'> & {
  href: string;
};

export default function ContactLink({
  href,
  children,
  ...props
}: Props) {
  const box = useRef<HTMLDialogElement>(null);

  const [status, setStatus] = useState('');

  const style = {
    ...props.style,
    cursor: 'pointer',
    pointerEvents: 'auto',
    userSelect: 'none',
  } as const;

  if (!href.startsWith('mailto:')) {
    return (
      <a
        {...props}
        href={href}
        style={style}
      >
        {children}
      </a>
    );
  }

  const email = href.slice(7);

  const gmail =
    'https://mail.google.com/mail/?view=cm&fs=1&to=' +
    encodeURIComponent(email);

  const action =
    'block w-full cursor-pointer rounded-xl ' +
    'border border-indigo-200 p-3 text-center ' +
    'font-medium text-indigo-700 hover:bg-indigo-50 ' +
    'transition-colors duration-200';

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);

      setStatus('Email address copied.');
    } catch {
      setStatus(
        'Select the address above and copy it manually.'
      );
    }
  }

  return (
    <>
      <a
        {...props}
        href={href}
        style={style}
        onClick={() => {
          setStatus('');

          if (box.current && !box.current.open) {
            box.current.showModal();
          }
        }}
      >
        {children}
      </a>

      <dialog
        ref={box}
        aria-label="Email Zahra Hajizadeh"
        className="m-auto w-[92vw] max-w-sm
        rounded-2xl bg-white p-6 text-left
        text-slate-900 shadow-xl
        backdrop:bg-slate-900/40"
      >
        <h2 className="text-lg font-semibold">
          Email Zahra Hajizadeh
        </h2>

        <p
          className="my-3 select-all break-all
          text-sm text-indigo-700"
        >
          {email}
        </p>

        <p className="mb-4 text-sm text-slate-600">
          If your email app didn't open, choose
          an option below.
        </p>

        <div className="grid gap-2">
          <a
            className={action}
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
          >
            Write in Gmail
          </a>

          <a
            className={action}
            href={href}
          >
            Open email app
          </a>

          <button
            type="button"
            className={action}
            onClick={copyEmail}
          >
            Copy email address
          </button>

          <p
            role="status"
            className="text-sm text-emerald-700"
          >
            {status}
          </p>

          <button
            type="button"
            className="cursor-pointer rounded-xl
            p-2 text-sm text-slate-600
            hover:bg-slate-100"
            onClick={() => box.current?.close()}
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
