<?php

namespace App\Http\Controllers;

use App\Models\Exam;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ExamController extends Controller
{
    use ApiResponses;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // $courses = Course::paginate(10);
            $exams = Exam::with(['student', 'course'])->orderBy('subject', 'asc')->paginate(50);
            return $this->successResponse($exams, 'Exams Retrieved Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to retrieve exams', $th->getMessage());
        }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'student_id' => 'required|exists:students,id',
                'course_id'  => 'required|exists:courses,id',
                'subject'    => [
                    'required',
                    'string',
                    'max:255',
                    Rule::unique('exams')->where('student_id', $request->student_id),
                ],
                'mark' => 'required|numeric|decimal:0,2|min:0|max:999.99',
            ]);

            $exam = Exam::create($validated);
            return $this->createdResponse($exam, 'Exam Created Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to create exam', $th->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Exam $exam)
    {
        try {
            return $this->successResponse($exam, 'Course retrieved successfully');
        } catch (\Exception $e) {
            return $this->notFoundResponse('Exam not found');
        }
        // } catch (\Throwable $th) {
        //     throw $th;
        // }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Exam $exam)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Exam $exam)
    {
        try {
            $validated = $request->validate([
                'student_id' => 'sometimes|exists:students,id',
                'course_id'  => 'sometimes|exists:courses,id',
                'subject'    => [
                    'required',
                    'string',
                    'max:255',
                    Rule::unique('exams')
                        ->where('student_id', $exam->student_id)
                        ->ignore($exam->id),
                ],
                'mark' => 'required|numeric|decimal:0,2|min:0|max:999.99',
            ]);

            $exam->update($validated);
            return $this->createdResponse($exam, 'Exam Created Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to create exam', $th->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Exam $exam)
    {
        try {
            $exam->delete();
            return $this->successResponse($exam, 'Exam Deleted Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to delete exam', $th->getMessage());
        }
    }
}
