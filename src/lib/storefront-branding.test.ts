import { describe, expect, it } from 'vitest'
import {
  DEFAULT_CONTACT,
  resolveContactAddress,
  resolveContactEmail,
  resolveContactPhone,
  resolveSiteDescription,
  resolveSiteTagline,
  STORE_DESCRIPTION,
  STORE_TAGLINE,
  normalizeTownSpelling,
} from '@/lib/storefront-branding'

describe('storefront-branding', () => {
  it('replaces legacy tagline and bakery description from CMS', () => {
    expect(resolveSiteTagline('Vintage & Modern Treasures')).toBe(STORE_TAGLINE)
    expect(resolveSiteDescription('Bakery & food')).toBe(STORE_DESCRIPTION)
  })

  it('uses confirmed contact details', () => {
    expect(resolveContactEmail('test.user.1@gmail.com')).toBe(DEFAULT_CONTACT.email)
    expect(resolveContactEmail('info@pastandpresent.co.za')).toBe('django.python.pro@gmail.com')
    expect(resolveContactPhone('0723342211')).toBe('0725235515')
    expect(
      resolveContactAddress('Online only — no street address, Hrtbeespoorte, NW, 0240, ZA'),
    ).toBe(DEFAULT_CONTACT.address)
    expect(normalizeTownSpelling('Hrtbeespoorte')).toBe('Hartbeespoort')
  })
})