import { Kysely, sql } from 'kysely';
import type { Database } from '../../db/schema'; 

export interface CreateWasteReportDTO {
  reporter_id: number;
  category_id: number;
  description: string | null;
  lat: number;
  lng: number;
  image_url: string | null;
  status: string;
}

export class WasteReportService {
  private db: Kysely<Database>;

  constructor(db: Kysely<Database>) {
    this.db = db;
  }

  public async createWasteReport(data: CreateWasteReportDTO) {
    const newReport = await this.db
      .insertInto('waste_reports')
      .values({
        reporter_id: data.reporter_id,
        category_id: data.category_id,
        description: data.description,
        // PostGIS expects Longitude (X) then Latitude (Y) with SRID 4326
        coordinates: sql`ST_SetSRID(ST_MakePoint(${data.lng}, ${data.lat}), 4326)`,
        image_url: data.image_url,
        status: data.status,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return newReport;
  }

  public async getWasteReportById(id: number) {
    const report = await this.db
      .selectFrom('waste_reports')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();

    return report;
  }

  public async getAllWasteReports() {
    const reports = await this.db
      .selectFrom('waste_reports')
      .selectAll()
      .execute();

    return reports;
  }
}