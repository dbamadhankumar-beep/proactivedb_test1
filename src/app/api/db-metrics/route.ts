'use server';

import {NextRequest, NextResponse} from 'next/server';
import type {FullDatabaseDetails} from '@/lib/types';

/**
 * API route to receive database metrics from an external agent.
 *
 * This endpoint expects a POST request with a JSON body containing
 * the database metrics. The `dbId` should be passed as a query parameter.
 *
 * Example Usage:
 * POST /api/db-metrics?dbId=prod_erp
 * Body: { ...metrics }
 */
export async function POST(req: NextRequest) {
  try {
    const {searchParams} = new URL(req.url);
    const dbId = searchParams.get('dbId');

    if (!dbId) {
      return NextResponse.json(
        {error: 'dbId query parameter is required'},
        {status: 400}
      );
    }

    const data: Partial<FullDatabaseDetails> = await req.json();

    // In a real application, you would update your data source here.
    // For this example, we'll just log the received data.
    console.log(`Received metrics for ${dbId}:`, data);

    return NextResponse.json({
      message: `Successfully received metrics for ${dbId}`,
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      {error: 'Failed to process request'},
      {status: 500}
    );
  }
}
