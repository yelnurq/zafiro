import type {
    ClipboardEvent,
    FocusEvent,
    FormEvent,
    KeyboardEvent,
} from 'react';

const PHONE_PREFIX = '+7';
const MAX_PHONE_LENGTH = 12;

function normalizePhoneValue(value: string): string {
    const digits = value.replace(/\D/g, '');

    let localNumber = digits;

    if (localNumber.startsWith('7') || localNumber.startsWith('8')) {
        localNumber = localNumber.slice(1);
    }

    return `${PHONE_PREFIX}${localNumber}`.slice(0, MAX_PHONE_LENGTH);
}

export function handlePhoneFocus(event: FocusEvent<HTMLInputElement>): void {
    const input = event.currentTarget;

    if (!input.value) {
        input.value = PHONE_PREFIX;
    }

    if (!input.value.startsWith(PHONE_PREFIX)) {
        input.value = normalizePhoneValue(input.value);
    }

    const selectionStart = input.selectionStart ?? input.value.length;

    if (selectionStart < PHONE_PREFIX.length) {
        input.setSelectionRange(PHONE_PREFIX.length, PHONE_PREFIX.length);
    }
}

export function handlePhoneInput(event: FormEvent<HTMLInputElement>): void {
    const input = event.currentTarget;
    const selectionStart = input.selectionStart ?? input.value.length;

    input.value = normalizePhoneValue(input.value);

    const caret = Math.max(PHONE_PREFIX.length, selectionStart);
    input.setSelectionRange(caret, caret);
}

export function handlePhoneKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    const input = event.currentTarget;
    const selectionStart = input.selectionStart ?? 0;
    const selectionEnd = input.selectionEnd ?? selectionStart;
    const touchesPrefix = selectionStart < PHONE_PREFIX.length || selectionEnd < PHONE_PREFIX.length;

    if (event.key === 'ArrowLeft' && selectionStart <= PHONE_PREFIX.length) {
        event.preventDefault();
        return;
    }

    if (event.key === 'Backspace' && selectionStart <= PHONE_PREFIX.length) {
        event.preventDefault();
        return;
    }

    if (event.key === 'Delete' && selectionStart < PHONE_PREFIX.length) {
        event.preventDefault();
        return;
    }

    if (touchesPrefix && (event.key.length === 1 || event.key === 'Backspace' || event.key === 'Delete')) {
        event.preventDefault();
    }
}

export function handlePhonePaste(event: ClipboardEvent<HTMLInputElement>): void {
    event.preventDefault();

    const input = event.currentTarget;
    const pastedText = event.clipboardData.getData('text');
    const rawSelectionStart = input.selectionStart ?? input.value.length;
    const selectionStart = Math.max(PHONE_PREFIX.length, rawSelectionStart);
    const selectionEnd = Math.max(selectionStart, input.selectionEnd ?? selectionStart);
    const nextRawValue =
        input.value.slice(0, selectionStart) +
        pastedText +
        input.value.slice(selectionEnd);

    input.value = normalizePhoneValue(nextRawValue);
    input.setSelectionRange(input.value.length, input.value.length);
}
