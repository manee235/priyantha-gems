<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class AdminAuth
{
    public function handle(Request $r, Closure $next)
    {
        $ok = config('admin.password')
            && $r->getUser() === config('admin.user')
            && hash_equals(config('admin.password'), (string) $r->getPassword());

        return $ok ? $next($r) : response('Login required', 401, ['WWW-Authenticate' => 'Basic']);
    }
}
