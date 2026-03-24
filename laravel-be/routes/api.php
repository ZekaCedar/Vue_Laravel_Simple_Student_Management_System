<?php

use App\Http\Controllers\CourseController;
use App\Http\Controllers\ExamController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::prefix(config('app.api_version'))->group(function () {

    // Student routes
    Route::apiResource('students', StudentController::class);
    Route::post('students/{student}/enroll', [StudentController::class, 'enroll']);
    Route::delete('students/{student}/unenroll', [StudentController::class, 'unenroll']);

    // Course routes
    Route::apiResource('courses', CourseController::class);

    // Exam routes
    Route::apiResource('exams', ExamController::class);

    // Report routes
    Route::prefix('reports')->group(function () {
        Route::get('studentavgmark',            [ReportController::class, 'avgMarkPerStudent']);
        Route::get('subjectavgmark',            [ReportController::class, 'avgMarkPerSubject']);
        Route::get('{reportType}/exportcsv', [ReportController::class, 'exportReportasCSV']);
    });
});

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
