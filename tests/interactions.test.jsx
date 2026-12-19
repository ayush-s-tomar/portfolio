import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CommandPalette from '../src/components/CommandPalette';
import Nav from '../src/components/Nav';
import PipelineExplorer from '../src/components/PipelineExplorer';
import Terminal from '../src/components/Terminal';

describe('command palette', () => {
  it('announces the active result and keeps keyboard focus inside the modal', () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

    const input = screen.getByRole('combobox', { name: 'Search sections and projects' });
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute('aria-activedescendant')).toBe('palette-option-0');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(input.getAttribute('aria-activedescendant')).toBe('palette-option-1');
    expect(document.getElementById('palette-option-1').getAttribute('aria-selected')).toBe('true');

    fireEvent.keyDown(input, { key: 'Tab' });
    expect(document.activeElement).toBe(input);
  });

  it('closes with Escape and restores focus to its opener', async () => {
    render(<CommandPalette />);
    const trigger = screen.getByRole('button', { name: /open command palette/i });
    trigger.focus();
    fireEvent.click(trigger);
    const input = screen.getByRole('combobox', { name: 'Search sections and projects' });
    await waitFor(() => expect(document.activeElement).toBe(input));

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(trigger);
  });
});

describe('terminal', () => {
  it('renders the current evaluation figures and project details from its commands', () => {
    render(<Terminal />);
    const log = screen.getByRole('log', { name: 'Terminal output' });

    fireEvent.click(screen.getByRole('button', { name: 'evals' }));
    expect(log.textContent).toContain('17.7% zero-shot -> 88.5% fine-tuned');
    expect(log.textContent).toContain('45 in CI');

    const input = screen.getByRole('textbox', { name: 'Type a command' });
    fireEvent.change(input, { target: { value: 'project askmydocs' } });
    fireEvent.submit(input.closest('form'));
    expect(log.textContent).toContain('AskMyDocs  [RAG');
    expect(log.textContent).toContain('https://intellect-docs-ai.vercel.app/');
  });
});

describe('pipeline explorer', () => {
  it('selects stages by click and supports arrow-key navigation', () => {
    render(<PipelineExplorer />);
    const retrieve = screen.getByRole('tab', { name: /03 Retrieve/ });
    fireEvent.click(retrieve);
    expect(retrieve.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tabpanel').textContent).toContain('full-text leg now ORs');

    fireEvent.keyDown(retrieve, { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: /04 Answer/ }).getAttribute('aria-selected')).toBe('true');
  });
});

describe('mobile navigation', () => {
  it('keeps every section link available in the compact mobile navigation strip', () => {
    render(<Nav />);
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const mobileStrip = nav.querySelector('[class*="md:hidden"]');
    expect(mobileStrip).not.toBeNull();

    const links = Array.from(mobileStrip.querySelectorAll('a')).map((link) => link.getAttribute('href'));
    expect(links).toEqual(['#work', '#evidence', '#ask', '#about', '#stack', '#contact']);
  });
});
