ALTER TABLE `members` ADD `handle` text;--> statement-breakpoint
ALTER TABLE `members` ADD `emotion` text DEFAULT 'hello' NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `members_handle_unique` ON `members` (`handle`);