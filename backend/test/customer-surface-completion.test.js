const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '../..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

test('customer-facing fare estimators are hidden while pricing remains reachable', () => {
  const home = read('index.html');
  const portal = read('customer/index.html');

  assert.match(home, /<a href="\.\/pages\/pricing\.html" data-lang="nav\.pricing">Pricing<\/a>/);
  assert.match(home, /<section class="home-fare-band" id="pricing" aria-labelledby="homeFareTitle" hidden>/);
  assert.match(portal, /<div class="fare-calculator" hidden aria-hidden="true">/);
});

test('customer tracking and scheduled-ride editing use live and editable flows', () => {
  const actions = read('customer/chunks/dashboard/scripts/page/navigation/other-actions.js');
  const schedule = read('customer/chunks/portal/scripts/booking-system/scheduled-preferences.js');

  assert.match(actions, /CustomerDashboardLiveOps\.openTracking\(rideId\)/);
  assert.doesNotMatch(actions, /Live tracking coming soon/);
  assert.match(schedule, /form\.dataset\.editingRideId/);
  assert.match(schedule, /Scheduled ride updated successfully!/);
  assert.match(schedule, /function resetScheduledRideEditor\(\)/);
});

test('driver dashboard provides vehicle editing and active-route viewing controls', () => {
  const page = read('pages/driver-dashboard.html');
  const script = read('driver/chunks/dashboard/scripts/dashboard-page.js');

  assert.match(page, /id="editVehicleModal"/);
  assert.match(script, /function saveVehicle\(event\)/);
  assert.match(script, /function viewRoute\(\)/);
  assert.doesNotMatch(script, /Vehicle edit feature coming soon/);
  assert.doesNotMatch(script, /Map view coming soon/);
});

test('tourism downloads create offline documents instead of placeholder notices', () => {
  const tourism = read('customer/js/tourism-guide.js');

  assert.match(tourism, /function downloadOfflineHtml\(/);
  assert.match(tourism, /goindia-travel-card\.html/);
  assert.match(tourism, /goindia-cultural-guide\.html/);
  assert.doesNotMatch(tourism, /download feature coming soon|PDF download coming soon/);
});
