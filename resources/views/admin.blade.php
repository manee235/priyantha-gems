<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Priyantha Gems admin</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<form class="container py-4" style="max-width:720px" method="post" enctype="multipart/form-data">@csrf
<h1 class="h3">Website content</h1>
@if(session('ok'))<div class="alert alert-success">{{ session('ok') }}</div>@endif
@foreach($errors->all() as $e)<div class="alert alert-danger">{{ $e }}</div>@endforeach
@foreach($site as $k=>$v)
<label class="form-label mt-3 text-capitalize">{{ $k }}</label>
<textarea class="form-control" name="{{ $k }}" rows="{{ substr_count($v,"\n")+1 }}">{{ $v }}</textarea>
@if(in_array($k,['ring','box','oval','hand','handBare','cards']))<input class="form-control mt-1" type="file" name="files[{{ $k }}]" accept="image/*">@endif
@endforeach
<button class="btn btn-primary mt-4">Save changes</button></form>
