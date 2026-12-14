# Changelog

## 1.0.2

- Fix Gift Message never appearing when planting a gift, and Page never
  appearing in the certificate filters. n8n evaluates the display conditions of
  a field inside a collection against that collection, not against the
  top-level parameters, so both conditions could never match. Gift Message is
  now shown directly below the recipient fields, and Page is always available
  in Filters.

## 1.0.1

- Correct the dashboard link for generating an application password.
- Remove test screenshots that the build had copied into the published package.
  No functional change.

## 1.0.0

First stable release, built to n8n's verified community node standards.

- **Breaking:** authentication now uses HTTP Basic Auth with your Bloomy Earth
  username and application password. The API key is no longer used.
- **Breaking:** the organization is taken from the authenticated user, so the
  `Organization ID` parameter is gone.
- Resources and operations restructured around trees, certificates, credits and
  activities.
- Plant a tree for yourself or gift a tree to someone else, from the same
  operation.
- Contribute VCS-certified VCUs, each one backed by 20 trees planted with a
  Bloomy Earth planting partner. VCS certification is always enabled and is not
  exposed as a parameter.
- Get one or many certificates, with pagination and summary/detail views. A
  single certificate can be picked from a list or entered by ID.
- Get the tree credit balance of your organization.
- Post an activity to the Bloomy Earth community.
- Node can be used as a tool by n8n AI Agents.
