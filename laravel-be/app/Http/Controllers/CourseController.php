<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    use ApiResponses;

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // $courses = Course::paginate(10);
            $courses = Course::orderBy('course_code', 'asc')->paginate(50);
            return $this->successResponse($courses, 'Courses Retrieved Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to retrieve courses', $th->getMessage());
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
                'course_name' => 'required|string|max:255',
                'course_code' => 'required|string|max:255',
            ]);

            $course = Course::create($validated);
            return $this->createdResponse($course, 'Course Created Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to create course', $th->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Course $course)
    {
        try {
            return $this->successResponse($course, 'Course retrieved successfully');
        } catch (\Exception $e) {
            return $this->notFoundResponse('Course not found');
        }
        // } catch (\Throwable $th) {
        //     throw $th;
        // }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Course $course)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Course $course)
    {
        try {
            $validated = $request->validate([
                'course_name' => 'required|string|max:255',
                'course_code' => 'required|string|max:255',
            ]);

            $course->update($validated);
            return $this->createdResponse($course, 'Course Updated Successfully');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return $this->validationErrorResponse($e->errors());
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to update course', $th->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Course $course)
    {
        try {
            $course->delete();
            return $this->successResponse($course, 'Course Deleted Successfully');
        } catch (\Throwable $th) {
            return $this->serverErrorResponse('Failed to delete course', $th->getMessage());
        }
    }
}
