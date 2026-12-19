import { describe, expect, it } from 'vitest'
import {
  DEFAULT_CONTACT,
  resolveContactAddress,
  resolveContactEmail,
  resolveSiteDescription,
  resolveSiteTagline,
  STORE_TAGLINE,
  normalizeTownSpelling,
} from '@/lib/storefront-branding'

describe('storefront-branding', () => {
  it('replaces legacy tagline and bakery description from CMS', () => {
    expect(resolveSiteTagline('Vintage & Modern Treasures')).toBe(STORE_TAGLINE)
    expect(resolveSiteDescription('Bakery & food')).toMatch(/Hartbeespoort/)
  })

  it('rejects test contact email and fixes town spelling', () => {
    expect(resolveContactEmail('test.user.1@gmail.com')).toBe(DEFAULT_CONTACT.email)
    expect(
      resolveContactAddress('Online only — no street address, Hrtbeespoorte, NW, 0240, ZA'),
    ).toBe(DEFAULT_CONTACT.address)
    expect(normalizeTownSpelling('Hrtbeespoorte')).toBe('Hartbeespoort')
  })
})