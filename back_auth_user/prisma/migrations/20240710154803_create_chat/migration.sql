-- DropIndex
DROP INDEX `ChaineMessageOnUser_chaineMessageId_fkey` ON `chainemessageonuser`;

-- DropIndex
DROP INDEX `ChaineMessageOnUser_userId_fkey` ON `chainemessageonuser`;

-- DropIndex
DROP INDEX `Message_chaineMessageId_fkey` ON `message`;

-- DropIndex
DROP INDEX `Message_userId_fkey` ON `message`;

-- AddForeignKey
ALTER TABLE `Message` ADD CONSTRAINT `Message_chaineMessageId_fkey` FOREIGN KEY (`chaineMessageId`) REFERENCES `ChaineMessage`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Message` ADD CONSTRAINT `Message_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChaineMessageOnUser` ADD CONSTRAINT `ChaineMessageOnUser_chaineMessageId_fkey` FOREIGN KEY (`chaineMessageId`) REFERENCES `ChaineMessage`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ChaineMessageOnUser` ADD CONSTRAINT `ChaineMessageOnUser_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
