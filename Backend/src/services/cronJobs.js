const cron = require('node-cron');
const Inventory = require('../models/Inventory');
const { sendLowStockAlert } = require('./emailService');
const { LOW_STOCK_CHECK_CRON } = require('../config/env');

// Cooldown period: don't re-alert for the same item within 6 hours
const ALERT_COOLDOWN_HOURS = 6;

/**
 * Check all inventory items. If any are below their lowStockThreshold
 * and haven't been alerted within the cooldown window, send a single
 * batched email listing all low-stock items.
 *
 * This avoids spamming the admin with one email per item.
 */
const checkLowStock = async () => {
  try {
    const now = new Date();
    const cooldownCutoff = new Date(now.getTime() - ALERT_COOLDOWN_HOURS * 60 * 60 * 1000);

    // Find items below threshold that haven't been alerted recently
    const lowStockItems = await Inventory.find({
      $expr: { $lt: ['$stockQuantity', '$lowStockThreshold'] },
      $or: [
        { lastAlertSentAt: null },
        { lastAlertSentAt: { $lt: cooldownCutoff } },
      ],
    });

    if (lowStockItems.length === 0) {
      console.log('[Cron] Low stock check: all items OK');
      return;
    }

    console.log(`[Cron] Low stock alert: ${lowStockItems.length} item(s) below threshold`);

    // Send one batched email
    await sendLowStockAlert(lowStockItems);

    // Update lastAlertSentAt for all alerted items
    const alertedIds = lowStockItems.map((item) => item._id);
    await Inventory.updateMany(
      { _id: { $in: alertedIds } },
      { $set: { lastAlertSentAt: now } }
    );

    console.log('[Cron] Low stock alert email sent and timestamps updated');
  } catch (err) {
    console.error('[Cron] Low stock check failed:', err.message);
    // Don't crash the app — cron errors should be logged but swallowed
  }
};

/**
 * Start the cron job for low stock checking.
 * Schedule is configurable via LOW_STOCK_CHECK_CRON env var.
 * Default: every 30 minutes ( every-30-mins cron expression )
 */
const startCronJobs = () => {
  if (!cron.validate(LOW_STOCK_CHECK_CRON)) {
    console.warn(`[Cron] Invalid cron expression: "${LOW_STOCK_CHECK_CRON}". Using default.`);
  }

  const schedule = cron.validate(LOW_STOCK_CHECK_CRON)
    ? LOW_STOCK_CHECK_CRON
    : '*/30 * * * *';

  cron.schedule(schedule, checkLowStock);
  console.log(`[Cron] Low stock check scheduled: ${schedule}`);
};

// Export checkLowStock for manual testing via API or seed script
module.exports = { startCronJobs, checkLowStock };
