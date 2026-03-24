<?php

namespace App\Http\Controllers;

use App\Services\ReportService;
use App\Traits\ApiResponses;

class ReportController extends Controller
{
    use ApiResponses;

    /**
     * CSV export configuration per report type.
     */
    private array $reportTypes = [
        'rpt001' => [
            'serviceMethod' => 'avgMarkPerStudent',
            'headers'       => ['Student ID', 'Student Name', 'Average Mark'],
            'filename'      => 'avg_mark_per_student.csv',
        ],
        'rpt002' => [
            'serviceMethod' => 'avgMarkPerSubject',
            'headers'       => ['Subject', 'Average Mark'],
            'filename'      => 'avg_mark_per_subject.csv',
        ],
    ];

    /**
     * Inject the ReportService via constructor.
     */
    public function __construct(private ReportService $reportService) {}

    /**
     * Get the average mark for each student.
     */
    public function avgMarkPerStudent()
    {
        try {
            $report = $this->reportService->avgMarkPerStudent();
            return $this->successResponse($report, 'Average Mark Per Student Report retrieved successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to retrieve Average Mark Per Student Report', $th->getMessage());
        }
    }

    /**
     * Get the average mark for each subject.
     */
    public function avgMarkPerSubject()
    {
        try {
            $report = $this->reportService->avgMarkPerSubject();
            return $this->successResponse($report, 'Average Mark Per Subject Report retrieved successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to retrieve Average Mark Per Subject Report', $th->getMessage());
        }
    }

    /**
     * Export report by type code as CSV.
     * RPT001 = avg mark per student
     * RPT002 = avg mark per subject
     */
    public function exportReportasCSV(string $reportType)
    {
        try {

            $reportType = strtolower($reportType);

            if (!array_key_exists($reportType, $this->reportTypes)) {
                return $this->notFoundResponse("Report type [$reportType] not found");
            }

            $config        = $this->reportTypes[$reportType];
            $serviceMethod = $config['serviceMethod'];
            $data          = $this->reportService->$serviceMethod()->toArray();

            return $this->exportCsv($data, $config['headers'], $config['filename']);
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to export report', $th->getMessage());
        }
    }
}
