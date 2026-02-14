import { TestBed } from '@angular/core/testing';
import { MahasiswaService } from './mahasiswa';

describe('MahasiswaService', () => {
  let service: MahasiswaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MahasiswaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
