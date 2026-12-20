# north-pole-toy-factory

Demo target for [Elf on the Shell](https://github.com/Chinteyley/elf-on-the-shell): a tiny Node service with
three real, known-vulnerable dependencies (lodash, minimist, semver) and one *hijacked* dependency,
`tinsel-lights`, vendored as a local tarball.

`tinsel-lights`' postinstall script plays the part of a supply-chain worm. It is **disarmed outside
NVIDIA OpenShell**: it only acts when its GitHub token is an OpenShell credential placeholder
(`openshell:resolve:env:…`), so installing this repo on a normal machine does nothing.

```sh
npm test
```
