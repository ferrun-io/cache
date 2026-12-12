# ferrun-io/cache

File-level directory cache for GitHub Actions workflows on [Ferrun](https://ferrun.io) runners.

Ferrun stores files directly instead of packing tar archives, uploads only changed chunks after a build, and restores files from runner disk or your configured storage.

## Usage

```yaml
- id: routes
  uses: ferrun-io/cache@v1
  with:
    path: .cache/routing
    name: routing-v3
```

## Inputs

| Input | Required | Default | Description |
| --- | --- | --- | --- |
| `path` | Yes | — | Newline-separated paths or glob patterns (`!` excludes). |
| `name` | Yes | — | Cache name updated as files change. |
| `save-always` | No | `false` | Save even if a step fails. |
| `fail-on-miss` | No | `false` | Fail the step on a cache miss. |

## Outputs

| Output | Description |
| --- | --- |
| `cache-hit` | `'true'` on a hit; empty on a miss. |
| `cache-revision` | Numeric ID of the restored entry; empty on a miss. |

## Non-Ferrun runners

Ferrun runners handle this action natively and skip `index.js`. Other runners execute `index.js`, emit a warning, and leave `cache-hit` empty—or fail if `fail-on-miss` is `true`.
