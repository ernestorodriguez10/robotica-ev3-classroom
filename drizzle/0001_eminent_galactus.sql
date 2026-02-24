CREATE TABLE `downloads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`fileId` int NOT NULL,
	`downloadedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `downloads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `files` (
	`id` int AUTO_INCREMENT NOT NULL,
	`practiceId` int NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`fileType` varchar(50) NOT NULL,
	`fileKey` varchar(500) NOT NULL,
	`fileUrl` text NOT NULL,
	`fileSize` int,
	`uploadedBy` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `files_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `practices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`courseYear` enum('1eso','2eso','3eso') NOT NULL,
	`practiceNumber` varchar(10) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`block` varchar(100) NOT NULL,
	`difficulty` enum('fàcil','mitjana','difícil') NOT NULL,
	`objectives` text,
	`evaluationCriteria` text,
	`extensionContent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `practices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `submissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`practiceId` int NOT NULL,
	`submissionDate` timestamp NOT NULL DEFAULT (now()),
	`assemblyGrade` int,
	`programmingGrade` int,
	`criteriaGrade` int,
	`extensionGrade` int,
	`finalGrade` int,
	`comments` text,
	`submissionFileUrl` text,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `submissions_id` PRIMARY KEY(`id`)
);
