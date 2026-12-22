import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Home from '@/pages/Home';

vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ user: { id: 'signed-in-user' }, isAdmin: false, loading: false }) }));
vi.mock('@/contexts/ThemeContext', () => ({ useTheme: () => ({ theme: 'light' }) }));
vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ ref: null, isVisible: true }) }));
vi.mock('@/components/MainNav', () => ({ default: () => null }));
vi.mock('@/components/MainFooter', () => ({ default: () => null }));
vi.mock('@/components/PataMobileServices', () => ({ default: () => null }));
vi.mock('@/integrations/supabase/profile', () => ({ getKYCSubmission: vi.fn().mockResolvedValue({ data: null }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));

function Location() { return <output data-testid="location">{useLocation().pathname}</output>; }

describe('public homepage access', () => {
  it('keeps a signed-in visitor on the homepage without requiring identity verification', async () => {
    const container = document.createElement('div');
    const root = createRoot(container);
    await act(async () => {
      root.render(<MemoryRouter initialEntries={['/']}><Home /><Location /></MemoryRouter>);
    });
    expect(container.querySelector('h1')?.textContent).toBe('YOUR BUSINESS,');
    expect(container.querySelector('output')?.textContent).toBe('/');
    await act(async () => root.unmount());
  });
});
