

import { NextResponse } from 'next/server';
import { CourseService } from '@/services/CourseService';
import { getAuthUserId } from '@/utils/auth';

export async function GET(request: Request, { params }: { params: { courseId: string } }) {
    try {

        const userId = await getAuthUserId();
        const courseId = parseInt(params.courseId, 10);

        if (!userId || isNaN(courseId)) {

            return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
        }

        const percentage = await CourseService.getOverallCourseProgress(userId, courseId);

        return NextResponse.json({ percentage: percentage });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 });
    }
}