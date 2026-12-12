# ApplyTrack — Database Documentation

**Database:** MongoDB Atlas  
**ODM:** Mongoose (`server/src/models/Application.js`)

---

## `Application` Collection Schema

| Field | Type | Required | Constraints / Default |
| :--- | :--- | :--- | :--- |
| `companyName` | String | Yes | Trimmed, max 120 chars |
| `jobRole` | String | Yes | Trimmed, max 120 chars |
| `jobType` | String | Yes | Enum: `Internship`, `Full-Time`, `Part-Time`, `Contract`, `Remote` |
| `location` | String | Yes | Trimmed, max 120 chars |
| `applicationDate` | Date | Yes | Valid date |
| `jobDescription` | String | No | Trimmed, default `""` |
| `jobUrl` | String | No | Trimmed, validated `http://` or `https://` URL when provided |
| `status` | String | No | Enum: `Wishlist`, `Applied`, `Under Review`, `Interview`, `Selected`, `Rejected` (default: `Applied`) |
| `interviewDate` | Date | No | Default `null` |
| `notes` | String | No | Trimmed, default `""` |
| `createdAt` | Date | Auto | Managed by Mongoose `timestamps: true` |
| `updatedAt` | Date | Auto | Managed by Mongoose `timestamps: true` |

## Indexes
- Text index on `{ companyName: 'text', jobRole: 'text', location: 'text' }` for search performance.
