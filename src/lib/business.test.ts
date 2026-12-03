import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { hasValidPhoneDigits, normalizePhoneDigits } from './phone';
const booking=z.object({branchId:z.string().regex(/^[0-9a-f]{24}$/),name:z.string().min(2),phone:z.string().min(8),category:z.enum(['Single Sharing','Double Sharing','Triple Sharing','Four Sharing']),guardianName:z.string().min(2),guardianPhone:z.string().min(8).refine(hasValidPhoneDigits),joiningDate:z.coerce.date()});
const fee=z.object({monthlyRent:z.number().nonnegative(),mess:z.number().nonnegative(),deposit:z.number().nonnegative()});
describe('hostel workflow invariants',()=>{
  it('accepts a properly scoped availability enquiry payload',()=>{expect(booking.safeParse({branchId:'a'.repeat(24),name:'Sample Student',phone:'9876543210',category:'Double Sharing',guardianName:'Guardian Sample',guardianPhone:'9876543210',joiningDate:'2027-01-01'}).success).toBe(true)});
  it('rejects malformed branch IDs and missing contact details',()=>{expect(booking.safeParse({branchId:'demo-branch',name:'A',phone:'123',category:'Double Sharing',guardianName:'Guardian Sample',guardianPhone:'9876543210',joiningDate:'2027-01-01'}).success).toBe(false)});
  it('rejects guardian contacts with fewer than eight numeric digits',()=>{expect(booking.safeParse({branchId:'a'.repeat(24),name:'Sample Student',phone:'9876543210',category:'Double Sharing',guardianName:'Guardian Sample',guardianPhone:'++++++++',joiningDate:'2027-01-01'}).success).toBe(false)});
  it('accepts known room categories and rejects unknown categories',()=>{const valid={branchId:'a'.repeat(24),name:'Sample Student',phone:'9876543210',category:'Double Sharing',guardianName:'Guardian Sample',guardianPhone:'9876500000',joiningDate:'2027-01-01'};expect(booking.safeParse(valid).success).toBe(true);expect(booking.safeParse({...valid,category:'Suite'}).success).toBe(false)});
  it('normalizes phone formats for status verification',()=>{expect(normalizePhoneDigits('+91 (98765) 43210')).toBe('919876543210');expect(hasValidPhoneDigits('---1234---')).toBe(false);expect(hasValidPhoneDigits('9876543210')).toBe(true)});
  it('represents staff-approved fees separately from student preference',()=>{expect(fee.parse({monthlyRent:6500,mess:2200,deposit:6500}).deposit).toBe(6500);expect(fee.safeParse({monthlyRent:-1,mess:0,deposit:0}).success).toBe(false)});
  it('keeps a public booking as enquiry; no field can self-approve admission',()=>{expect(booking.shape).not.toHaveProperty('status');expect(booking.shape).not.toHaveProperty('approvedFees')});
});
