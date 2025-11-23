CREATE TABLE `messageTags` (
	`id` int AUTO_INCREMENT NOT NULL,
	`messageId` int NOT NULL,
	`tagId` int NOT NULL,
	CONSTRAINT `messageTags_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tags` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`color` varchar(7) NOT NULL DEFAULT '#CDAF63',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `tags_id` PRIMARY KEY(`id`),
	CONSTRAINT `tags_name_unique` UNIQUE(`name`)
);
