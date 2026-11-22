import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Icon from './Icon';
import type { IconName } from './icons';
import styles from './DownloadDropdown.module.css';
import { brand, stableReleased } from '../../brand';
import { installCommand, winInstallCommand } from './data';

const REPO = 'luchavez-technologies/larakube-desktop-releases';
const RELEASES = `https://github.com/${REPO}/releases`;

export const FILES = {
  macArm: 'LaraKube-Desktop-mac-arm64.dmg',
  macIntel: 'LaraKube-Desktop-mac-x64.dmg',
  win: 'LaraKube-Desktop-windows-x64-setup.exe',
  linuxAppImage: 'LaraKube-Desktop-linux-x64.AppImage',
  linuxDeb: 'LaraKube-Desktop-linux-x64.deb',
} as const;

export type Channel = 'stable' | 'canary';
export type PlatformKey = 'mac-arm' | 'mac-intel' | 'win-x64' | 'linux-appimage' | 'linux-deb';

export const downloadUrl = (channel: Channel, file: string) =>
  channel === 'canary'
    ? `${RELEASES}/download/canary/${file}`
    : `${RELEASES}/latest/download/${file}`;

export interface PlatformOption {
  key: PlatformKey;
  os: 'mac' | 'windows' | 'linux';
  icon: IconName;
  title: string;
  sub: string;
  file: string;
}

export const PLATFORMS: PlatformOption[] = [
  {
    key: 'mac-arm',
    os: 'mac',
    icon: 'apple',
    title: 'Download for Mac – Apple Silicon',
    sub: '.dmg for M1, M2, M3, M4',
    file: FILES.macArm,
  },
  {
    key: 'mac-intel',
    os: 'mac',
    icon: 'apple',
    title: 'Download for Mac – Intel Chip',
    sub: '.dmg for x86_64 Mac',
    file: FILES.macIntel,
  },
  {
    key: 'win-x64',
    os: 'windows',
    icon: 'windows',
    title: 'Download for Windows – AMD64',
    sub: '.exe installer for 64-bit Windows',
    file: FILES.win,
  },
  {
    key: 'linux-appimage',
    os: 'linux',
    icon: 'linux',
    title: 'Download for Linux – AppImage',
    sub: 'Universal binary for 64-bit Linux',
    file: FILES.linuxAppImage,
  },
  {
    key: 'linux-deb',
    os: 'linux',
    icon: 'linux',
    title: 'Download for Linux – Debian / Ubuntu',
    sub: '.deb package for Debian, Ubuntu, Mint',
    file: FILES.linuxDeb,
  },
];

function detectPlatform(): PlatformOption {
  if (typeof navigator === 'undefined') {
    return PLATFORMS[0]; // fallback
  }

  const ua = navigator.userAgent.toLowerCase();
  const forced = new URLSearchParams(window.location.search).get('os');

  if (forced === 'windows' || ua.includes('win')) {
    return PLATFORMS.find((p) => p.key === 'win-x64')!;
  }

  if (forced === 'linux' || ua.includes('linux')) {
    return PLATFORMS.find((p) => p.key === 'linux-appimage')!;
  }

  if (forced === 'mac' || ua.includes('mac')) {
    return PLATFORMS.find((p) => p.key === 'mac-arm')!;
  }

  return PLATFORMS[0];
}

interface DownloadDropdownProps {
  channel?: Channel;
  className?: string;
}

export default function DownloadDropdown({
  channel = stableReleased ? 'stable' : 'canary',
  className,
}: DownloadDropdownProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [activePlatform, setActivePlatform] = useState<PlatformOption>(PLATFORMS[0]);
  const [copiedCli, setCopiedCli] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActivePlatform(detectPlatform());
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const primaryUrl = downloadUrl(channel, activePlatform.file);

  const copyCli = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  const cliCommand = activePlatform.os === 'windows' ? winInstallCommand : installCommand;

  return (
    <div className={clsx(styles.wrapper, className)} ref={dropdownRef}>
      <div className={styles.buttonGroup}>
        <a className={styles.primaryButton} href={primaryUrl}>
          <Icon name={activePlatform.icon} size={18} />
          <span>{activePlatform.title.replace(' – Apple Silicon', '').replace(' – AMD64', '').replace(' – AppImage', '')}</span>
        </a>
        <button
          type="button"
          className={clsx(styles.triggerButton, isOpen && styles.triggerActive)}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label="Select operating system or architecture"
        >
          <Icon name="chevronDown" size={16} />
        </button>
      </div>

      {isOpen && (
        <div className={styles.dropdown} role="menu">
          <div className={styles.menuSectionHeader}>Desktop App</div>
          {PLATFORMS.map((platform) => {
            const isCurrent = platform.key === activePlatform.key;
            return (
              <a
                key={platform.key}
                href={downloadUrl(channel, platform.file)}
                className={clsx(styles.menuItem, isCurrent && styles.itemDetected)}
                role="menuitem"
                onClick={() => setIsOpen(false)}
              >
                <Icon name={platform.icon} size={18} />
                <div className={styles.itemLabel}>
                  <span className={styles.itemTitle}>{platform.title}</span>
                  <span className={styles.itemSub}>{platform.sub}</span>
                </div>
                {isCurrent && <span className={styles.badgeDetected}>Detected</span>}
              </a>
            );
          })}

          <div className={styles.divider} />

          <div className={styles.menuSectionHeaderRow}>
            <span className={styles.menuSectionHeader}>Terminal / CLI</span>
            <span className={styles.cliIncludedBadge}>Included with Desktop</span>
          </div>
          <div
            className={styles.cliSnippet}
            role="button"
            tabIndex={0}
            onClick={() => copyCli(cliCommand)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                copyCli(cliCommand);
              }
            }}
            title="Click to copy standalone CLI install command"
          >
            <Icon name="terminal" size={14} />
            <span className={styles.cliText}>{cliCommand}</span>
            <Icon name={copiedCli ? 'check' : 'copy'} size={14} />
          </div>
          <p className={styles.cliHint}>
            Desktop installs and links the CLI automatically during setup.
          </p>

          <div className={styles.divider} />

          <Link to="/download" className={styles.footerLink} onClick={() => setIsOpen(false)}>
            <span>All downloads, checksums & instructions</span>
            <Icon name="external" size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}
