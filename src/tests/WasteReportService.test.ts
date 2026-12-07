import { describe, it, expect, beforeEach, vi } from 'vitest';
import { WasteReportService } from '../services/WasteReportService';

// Mock the Kysely database instance
const mockDb = {
  insertInto: vi.fn().mockReturnThis(),
  values: vi.fn().mockReturnThis(),
  returningAll: vi.fn().mockReturnThis(),
  executeTakeFirstOrThrow: vi.fn(),
  
  // New mocks for fetching data
  selectFrom: vi.fn().mockReturnThis(),
  selectAll: vi.fn().mockReturnThis(),
  where: vi.fn().mockReturnThis(),
  executeTakeFirst: vi.fn(),
  execute: vi.fn(), 
} as any;

describe('WasteReportService', () => {
  let wasteReportService: WasteReportService;

  beforeEach(() => {
    vi.clearAllMocks();
    wasteReportService = new WasteReportService(mockDb);
  });

  // Test for createWasteReport
  it('should successfully create a new waste report', async () => {
    // Arrange: Define the input payload
    const payload = {
      reporter_id: 42,
      category_id: 3,
      description: 'Large pile of electronic waste found near the trail.',
      lat: 52.5200,
      lng: 13.4050,
      image_url: 'https://example.com/waste-image.jpg',
      status: 'open'
    };

    // Arrange: Define the expected mock database return
    const mockReturnedReport = {
      id: 101,
      ...payload,
      created_at: new Date(),
    };

    mockDb.executeTakeFirstOrThrow.mockResolvedValue(mockReturnedReport);

    // Act: Call the method
    const result = await wasteReportService.createWasteReport(payload);

    // Assert: Verify the database operations and the returned object
    expect(mockDb.insertInto).toHaveBeenCalledWith('waste_reports');
    expect(mockDb.values).toHaveBeenCalled();
    expect(result.id).toBe(101);
    expect(result.status).toBe('open');
    expect(result.category_id).toBe(3);
  });

  // Test for getWasteReportById
  it('should successfully retrieve a waste report by its ID', async () => {
    const mockReturnedReport = {
      id: 101,
      reporter_id: 42,
      category_id: 3,
      description: 'Large pile of electronic waste found near the trail.',
      created_at: new Date(),
      coordinates: '0101000020E610000000000000000000000000000000000000',
      image_url: 'https://example.com/waste-image.jpg',
      status: 'open'
    };

    mockDb.executeTakeFirst.mockResolvedValue(mockReturnedReport);

    const result = await wasteReportService.getWasteReportById(101);

    expect(mockDb.selectFrom).toHaveBeenCalledWith('waste_reports');
    expect(mockDb.selectAll).toHaveBeenCalled();
    expect(mockDb.where).toHaveBeenCalledWith('id', '=', 101);
    
    expect(result).not.toBeUndefined();
    expect(result?.id).toBe(101);
    expect(result?.category_id).toBe(3);
  });

  // Test for getAllWasteReports
  it('should successfully retrieve all waste reports', async () => {
    const mockReturnedReports = [
      {
        id: 101,
        reporter_id: 42,
        category_id: 3,
        description: 'Electronic waste.',
        created_at: new Date(),
        coordinates: '0101000020E610000000000000000000000000000000000000',
        image_url: null,
        status: 'open'
      },
      {
        id: 102,
        reporter_id: 15,
        category_id: 1,
        description: 'Glass bottles in the park.',
        created_at: new Date(),
        coordinates: '0101000020E610000000000000000000000000000000000000',
        image_url: 'https://example.com/glass.jpg',
        status: 'resolved'
      }
    ];

    mockDb.execute.mockResolvedValue(mockReturnedReports);

    const result = await wasteReportService.getAllWasteReports();

    expect(mockDb.selectFrom).toHaveBeenCalledWith('waste_reports');
    expect(mockDb.selectAll).toHaveBeenCalled();
    expect(mockDb.execute).toHaveBeenCalled();
    
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
    expect(result[0].id).toBe(101);
    expect(result[1].status).toBe('resolved');
  });
});
