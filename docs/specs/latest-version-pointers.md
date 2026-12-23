# Pointers to the latest version

> Related: `/github-ops` ([SKILL.md](../../github-ops/SKILL.md), [release.md](../../github-ops/release.md)) · `/electron-scaffold` ([macos-signing.md](../../electron-scaffold/macos-signing.md))

## Problem Statement

An update feed or a website named a new version whose installers were not there yet, or were not the released files. Users who clicked the download got a 404, and installed apps were sent to an update they could not install.

## Solution

Whoever releases a version changes the pointers to it last, once every file they will point to has been read back the way a user downloads it.

## Functional Requirements

### latest-version-pointers::REQ-001 A pointer is changed

Applies to every change of a pointer to the latest version, by a release workflow or by hand, with or without an upload in the same go. Such a pointer is a file or a constant through which users or installed apps find a new version: an update feed such as `latest.json` or an appcast, the latest version a website reads, a version constant on a site. A pointer that takes effect when a GitHub release is published follows latest-version-pointers::REQ-002 instead.

- latest-version-pointers::REQ-001/AC-01: Every file of the version is uploaded before any pointer is changed.
- latest-version-pointers::REQ-001/AC-02: Before a pointer is changed, each file it will point to is read back from each download source, through the address users download from. The file is reachable there, and its size or its hash equals that of the released file.
- latest-version-pointers::REQ-001/AC-03: Where one file cannot be read back, or its size or hash differs, the release has failed and every pointer stays as it was.
- latest-version-pointers::REQ-001/AC-04: The release workflow, or the record of the work by hand, shows the step that reads the files back. It stands before every step that changes a pointer, and none of those runs when it fails.

### latest-version-pointers::REQ-002 A pointer takes effect with a GitHub release (direct acceptance)

Once the release is published, the pointer is fetched through the address users download from. It names this version, and each file it points to can be downloaded with the size or the hash of the released file. Where one of these does not hold, the release has failed and the user is told at once.

## Failure modes and boundaries

1. **A pointer is set back to an earlier version, with no upload** (latest-version-pointers::REQ-001/AC-02).
2. **One of several download sources lacks a file** (latest-version-pointers::REQ-001/AC-02, latest-version-pointers::REQ-001/AC-03).
3. **One release has a pointer that takes effect with it and another one on a website** (latest-version-pointers::REQ-002 for the first, latest-version-pointers::REQ-001 for the second).

## Out of Scope

- Whether sizes or hashes are compared, and the order among several pointers. The project decides these.
