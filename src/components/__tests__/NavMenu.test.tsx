import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { NavMenu } from '../NavMenu';

const renderWithRouter = (initialEntries: string[] = ['/'], onResumeClick?: () => void) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <NavMenu onResumeClick={onResumeClick} />
    </MemoryRouter>,
  );

describe('NavMenu', () => {
  it('renders floating pill with You’re here indicator and Menu toggle', () => {
    renderWithRouter();
    expect(screen.getByText(/you're here/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument();
  });

  it('opens full-screen editorial menu with all navigation items', () => {
    const onResumeClick = vi.fn();
    renderWithRouter(['/'], onResumeClick);

    fireEvent.click(screen.getByRole('button', { name: /menu/i }));

    const dialog = screen.getByRole('dialog', { name: /site menu/i });
    expect(dialog).toBeInTheDocument();

    ['Start', 'About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].forEach(
      (label) => {
        expect(screen.getByRole('button', { name: new RegExp(`^\\d+\\s*${label}$`) })).toBeInTheDocument();
      },
    );

    expect(screen.getByRole('button', { name: /all services/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /resume/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /nithinpoojari717@gmail\.com/i })).toBeInTheDocument();
  });

  it('shows Services as active location when rendered on /services route', () => {
    renderWithRouter(['/services']);
    expect(screen.getByText('Services')).toBeInTheDocument();
  });
});
