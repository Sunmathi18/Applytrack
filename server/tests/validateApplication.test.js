const assert = require('node:assert/strict');
const test = require('node:test');
const Application = require('../src/models/Application');
const validateApplication = require('../src/middleware/validateApplication');

const validPayload = () => ({
  companyName: 'Acme',
  jobRole: 'Developer',
  jobType: 'Internship',
  location: 'Remote',
  applicationDate: '2025-02-28',
  jobDescription: '',
  jobUrl: '',
  status: 'Applied',
  interviewDate: null,
  notes: '',
});

const runValidation = (body) => {
  const req = { body };
  let response;
  let nextCalled = false;
  const res = {
    status(statusCode) {
      response = { statusCode };
      return this;
    },
    json(payload) {
      response = { ...response, payload };
      return this;
    },
  };

  validateApplication(req, res, () => {
    nextCalled = true;
  });

  return { req, response, nextCalled };
};

test('accepts valid payloads and trims string fields', () => {
  const payload = {
    ...validPayload(),
    companyName: '  Acme  ',
    jobRole: ' Developer ',
    jobType: ' Internship ',
    location: ' Remote ',
    applicationDate: ' 2025-02-28 ',
    jobDescription: '  Role details  ',
    jobUrl: ' https://example.com/job ',
    status: ' Applied ',
    interviewDate: ' 2025-03-01 ',
    notes: '  Follow up  ',
  };

  const result = runValidation(payload);

  assert.equal(result.nextCalled, true);
  assert.equal(result.response, undefined);
  assert.deepEqual(result.req.body, {
    ...validPayload(),
    companyName: 'Acme',
    jobRole: 'Developer',
    location: 'Remote',
    jobDescription: 'Role details',
    jobUrl: 'https://example.com/job',
    interviewDate: '2025-03-01',
    notes: 'Follow up',
  });
});

test('rejects impossible application and interview calendar dates', () => {
  const applicationResult = runValidation({
    ...validPayload(),
    applicationDate: '2025-02-29',
  });
  assert.equal(applicationResult.response.statusCode, 400);
  assert.ok(applicationResult.response.payload.errors.some((error) =>
    error.startsWith('applicationDate:')
  ));

  const interviewResult = runValidation({
    ...validPayload(),
    interviewDate: '2025-04-31',
  });
  assert.equal(interviewResult.response.statusCode, 400);
  assert.ok(interviewResult.response.payload.errors.some((error) =>
    error.startsWith('interviewDate:')
  ));
});

test('rejects every supplied status that is not an allowed string', async (t) => {
  for (const status of [null, false, '', 0, {}, 'Unknown']) {
    await t.test(`status ${JSON.stringify(status)}`, () => {
      const result = runValidation({ ...validPayload(), status });
      assert.equal(result.response.statusCode, 400);
      assert.ok(result.response.payload.errors.some((error) =>
        error.startsWith('status:')
      ));
    });
  }
});

test('rejects overlong text fields with field-specific errors', () => {
  const result = runValidation({
    ...validPayload(),
    companyName: 'c'.repeat(121),
    jobDescription: 'd'.repeat(2001),
    notes: 'n'.repeat(1001),
  });

  assert.equal(result.response.statusCode, 400);
  for (const field of ['companyName', 'jobDescription', 'notes']) {
    assert.ok(result.response.payload.errors.some((error) =>
      error.startsWith(`${field}:`)
    ));
  }
});

test('Mongoose schema applies matching description and notes limits', () => {
  assert.equal(Application.schema.path('jobDescription').options.maxlength[0], 2000);
  assert.equal(Application.schema.path('notes').options.maxlength[0], 1000);
});
