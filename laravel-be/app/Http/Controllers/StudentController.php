<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    use ApiResponses;

    /**
     * Display a listing of the resource.
     * Display paginated listing of all students
     *
     */
    public function index()
    {
        try {
            // $students = Student::paginate(10);
            $students = Student::with('course')->orderBy('first_name', 'asc')->paginate(50);
            return $this->successResponse($students, 'Students Retrieved Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to retrieve students', $th->getMessage());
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
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|email|unique:students'
            ]);

            $student = Student::create($validated);
            return $this->createdResponse($student, 'Student Created Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to create student', $th->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Student $student)
    {
        try {
            return $this->successResponse($student, 'Student retrieved successfully');
        } catch (\Exception $e) {
            return $this->notFoundResponse('Student not found');
        }
        // } catch (\Throwable $th) {
        //     throw $th;
        // }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Student $student)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Student $student)
    {
        try {
            $validated = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|email|unique:students,email,' . $student->id
            ]);

            $student->update($validated);
            return $this->successResponse($student, 'Student Updated Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to update student', $th->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student)
    {
        try {
            $student->delete();
            return $this->successResponse($student, 'Student Deleted Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to delete student', $th->getMessage());
        }
    }

    /**
     * Enroll student in a course.
     */
    public function enroll(Request $request, Student $student)
    {
        try {
            $validated = $request->validate([
                'course_id' => 'required|exists:courses,id',
            ]);

            $student->update($validated);
            return $this->successResponse($student->load('course'), 'Student Enrolled Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to enroll student', $th->getMessage());
        }
    }

    /**
     * Remove student from course.
     */
    public function unenroll(Student $student)
    {
        try {
            $student->update(['course_id' => null]);
            return $this->successResponse(null, 'Student Unenrolled Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to unenroll student', $th->getMessage());
        }
    }
}
