// SPIKE (throwaway): proves BragBoard can render real @astryxdesign/core
// components under the Pumpkin theme in Vite, with zero StyleX build step -
// just the precompiled astryx.css + runtime <Theme>. Delete after verifying.
import { useState } from 'react';
import { Theme } from '@astryxdesign/core';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { ToggleButton } from '@astryxdesign/core/ToggleButton';
import { Tooltip } from '@astryxdesign/core/Tooltip';
import { Moon, Sparkle } from '@phosphor-icons/react';
import { pumpkinTheme } from './themes/pumpkin';

export function Spike() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [life, setLife] = useState(false);

  return (
    <Theme theme={pumpkinTheme} mode={mode}>
      <div
        style={{
          position: 'fixed',
          top: 12,
          left: 12,
          zIndex: 9999,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          background: 'var(--color-background-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 18,
          boxShadow: '0 12px 24px #0000001a',
        }}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Button variant="primary" label="Add" />
          <Button variant="secondary" label="Secondary" />
          <Button variant="ghost" label="Ghost" />
          <Button variant="destructive" label="Delete" />
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Tooltip content="Dark theme" placement="below">
            <IconButton
              label="Theme"
              variant="ghost"
              icon={<Moon size={18} />}
              onClick={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))}
            />
          </Tooltip>
          <ToggleButton
            label="Life-changing"
            icon={<Sparkle size={16} />}
            isPressed={life}
            onPressedChange={setLife}
          />
          <Button variant="primary" size="sm" label="Small" />
          <Button variant="primary" size="lg" label="Large" />
        </div>
      </div>
    </Theme>
  );
}
