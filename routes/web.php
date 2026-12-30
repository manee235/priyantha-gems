<?php

use App\Http\Middleware\AdminAuth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB, Route};

$site = fn () => array_merge(config('site'), DB::table('contents')->pluck('value', 'key')->all());

Route::get('/', fn () => view('site', ['site' => $site()]));

Route::middleware(AdminAuth::class)->group(function () use ($site) {
    Route::get('/admin', fn () => view('admin', ['site' => $site()]));

    Route::post('/admin', function (Request $r) {
        $r->validate(['files.*' => 'image|max:8192', 'button_url' => 'required|url:http,https']);

        foreach (array_keys(config('site')) as $k) {
            $v = $r->file("files.$k")
                ? asset('storage/'.$r->file("files.$k")->store('site', 'public'))
                : $r->input($k);

            if ($v !== null) {
                DB::table('contents')->updateOrInsert(['key' => $k], ['value' => str_replace("\r", '', $v)]);
            }
        }

        return back()->with('ok', 'Saved');
    });
});
