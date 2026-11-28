ALTER TABLE `members` ADD `status` text DEFAULT 'approved' NOT NULL;--> statement-breakpoint
ALTER TABLE `members` ADD `requested_at` text;--> statement-breakpoint
ALTER TABLE `members` ADD `reviewed_at` text;--> statement-breakpoint
ALTER TABLE `members` ADD `reviewed_by` text;