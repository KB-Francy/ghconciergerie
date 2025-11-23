CREATE TABLE `notificationLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`proprietaireId` int NOT NULL,
	`messageId` int NOT NULL,
	`type` enum('new_message','new_devis') NOT NULL,
	`email` varchar(320) NOT NULL,
	`status` enum('pending','sent','failed') NOT NULL DEFAULT 'pending',
	`sentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notificationLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `proprietaires` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20),
	`formule` enum('standard','premium','luxe') NOT NULL DEFAULT 'standard',
	`notificationEmail` varchar(320) NOT NULL,
	`notificationsEnabled` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `proprietaires_id` PRIMARY KEY(`id`),
	CONSTRAINT `proprietaires_email_unique` UNIQUE(`email`)
);
