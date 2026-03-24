<?php

namespace App\Traits;

trait ApiResponses
{
    /**
     * Return a success JSON response.
     */
    protected function successResponse($data, string $message = 'Success', int $code = 200)
    {
        return response()->json([
            'status'  => 'success',
            'message' => $message,
            'data'    => $data
        ], $code);
    }

    /**
     * Return a created JSON response.
     */
    protected function createdResponse($data, string $message = 'Created successfully')
    {
        return response()->json([
            'status'  => 'success',
            'message' => $message,
            'data'    => $data
        ], 201);
    }

    /**
     * Return a not found JSON response.
     */
    protected function notFoundResponse(string $message = 'Record not found')
    {
        return response()->json([
            'status'  => 'error',
            'message' => $message,
            'data'    => null
        ], 404);
    }

    /**
     * Return a validation error JSON response.
     */
    protected function validationErrorResponse($errors, string $message = 'Validation failed')
    {
        return response()->json([
            'status'  => 'error',
            'message' => $message,
            'errors'  => $errors
        ], 422);
    }

    /**
     * Return a server error JSON response.
     */
    protected function serverErrorResponse(string $message = 'Something went wrong', $error = null)
    {
        return response()->json([
            'status'  => 'error',
            'message' => $message,
            'error'   => $error
        ], 500);
    }

    /**
     * Return a deleted JSON response.
     */
    protected function deletedResponse(string $message = 'Deleted successfully')
    {
        return response()->json([
            'status'  => 'success',
            'message' => $message,
            'data'    => null
        ], 200);
    }

    /**
     * CSV export method.
     * Pass data, headers and filename.
     */
    protected function exportCsv(array $data, array $headers, string $filename)
    {
        $callback = function () use ($data, $headers) {
            $file = fopen('php://output', 'w');

            // write header row
            fputcsv($file, $headers);

            // write data rows
            foreach ($data as $row) {
                fputcsv($file, array_values($row));
            }

            fclose($file);
        };

        return response()->stream($callback, 200, [
            'Content-Type'        => 'text/csv',
            'Content-Disposition' => "attachment; filename=$filename",
        ]);
    }
}
