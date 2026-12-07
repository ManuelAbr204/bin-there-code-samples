import { describe, it, expect, beforeEach, vi } from 'vitest';
import { EventService } from '../services/EventService'; 

// Switched from jest to vitest for mocking and testing
const mockDb = {
  insertInto: vi.fn().mockReturnThis(),
  values: vi.fn().mockReturnThis(),
  returningAll: vi.fn().mockReturnThis(),
  executeTakeFirstOrThrow: vi.fn(),
  
  selectFrom: vi.fn().mockReturnThis(),
  selectAll: vi.fn().mockReturnThis(),
  where: vi.fn().mockReturnThis(),
  executeTakeFirst: vi.fn(),
  execute: vi.fn(), // New mock for fetching multiple rows
} as any;

describe('EventService', () => {
  let eventService: EventService;

  beforeEach(() => {
    vi.clearAllMocks();
    eventService = new EventService(mockDb);
  });

  it('should successfully create a new pickup event', async () => {
    const payload = {
      organizer_id: 123,
      title: 'Park Cleanup',
      description: 'Removing litter from the central park.',
      start_time: new Date('2026-08-15T10:00:00Z'),
      max_capacity: 10,
      lat: 52.5200, 
      lng: 13.4050 
    };

    const mockReturnedEvent = {
      id: 456,
      ...payload,
      created_at: new Date(),
    };

    mockDb.executeTakeFirstOrThrow.mockResolvedValue(mockReturnedEvent);

    const result = await eventService.createEvent(payload);

    expect(mockDb.insertInto).toHaveBeenCalledWith('pickup_events');
    expect(mockDb.values).toHaveBeenCalled();
    expect(result.id).toBe(456);
    expect(result.title).toBe('Park Cleanup');
  });

  it('should successfully retrieve an event by its ID', async () => {
    // Arrange: Define the expected output from the database
    const mockReturnedEvent = {
      id: 99,
      organizer_id: 1,
      title: 'Riverbank Cleanup',
      description: 'Clearing plastic from the riverbanks.',
      start_time: new Date('2026-09-01T10:00:00Z'),
      max_capacity: 15,
      created_at: new Date(),
      coordinates: '0101000020E610000000000000000000000000000000000000' // Mock PostGIS point
    };

    // Tell our mock database to return this event when executeTakeFirst is called
    mockDb.executeTakeFirst.mockResolvedValue(mockReturnedEvent);

    // Act: Call the method with an ID of 99
    const result = await eventService.getEventById(99);

    // Assert: Verify Kysely chained the right commands
    expect(mockDb.selectFrom).toHaveBeenCalledWith('pickup_events');
    expect(mockDb.selectAll).toHaveBeenCalled();
    expect(mockDb.where).toHaveBeenCalledWith('id', '=', 99);
    
    // Verify the result matches our mock
    expect(result).not.toBeUndefined();
    expect(result?.id).toBe(99);
    expect(result?.title).toBe('Riverbank Cleanup');
  });

  it('should successfully retrieve all pickup events', async () => {
    // Arrange: Define an array of expected events
    const mockReturnedEvents = [
      {
        id: 1,
        organizer_id: 1,
        title: 'Park Cleanup',
        description: 'Cleaning the central park.',
        start_time: new Date('2026-08-15T10:00:00Z'),
        max_capacity: 10,
        created_at: new Date(),
        coordinates: '0101000020E610000000000000000000000000000000000000'
      },
      {
        id: 2,
        organizer_id: 2,
        title: 'Riverbank Cleanup',
        description: 'Clearing plastic from the riverbanks.',
        start_time: new Date('2026-09-01T10:00:00Z'),
        max_capacity: 15,
        created_at: new Date(),
        coordinates: '0101000020E610000000000000000000000000000000000000'
      }
    ];

    // Tell our mock database to return this array when execute is called
    mockDb.execute.mockResolvedValue(mockReturnedEvents);

    // Act: Call the method
    const result = await eventService.getAllEvents();

    // Assert: Verify Kysely chained the right commands
    expect(mockDb.selectFrom).toHaveBeenCalledWith('pickup_events');
    expect(mockDb.selectAll).toHaveBeenCalled();
    expect(mockDb.execute).toHaveBeenCalled();
    
    // Verify the result is an array with the correct length and data
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
    expect(result[0].title).toBe('Park Cleanup');
    expect(result[1].title).toBe('Riverbank Cleanup');
  });
});