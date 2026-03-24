<?php

namespace App\Services;

use App\Models\Exam;
use App\Models\Student;

class ReportService
{
    /**
     * Get the average mark for each student.
     */
    public function avgMarkPerStudent()
    {
        $result =  Student::with('exams')
            ->get()
            ->map(fn($student) => [
                'student_id' => $student->id,
                'student_name' => $student->first_name . ' ' . $student->last_name,
                'avg_mark' => round($student->exams->avg('mark'), 2),
            ])
            ->sortByDesc('avg_mark')
            ->values();

        return $result;
    }

    /**
     * Get the average mark for each subject.
     */
    public function avgMarkPerSubject()
    {

        $result = Exam::all()
            ->groupBy('subject')
            ->map(fn($exams, $subject) => [
                'subject' => $subject,
                'avg_mark' => round($exams->avg('mark'), 2),
            ]);

        return $result;
    }
}
