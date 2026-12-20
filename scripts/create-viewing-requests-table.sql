CREATE TABLE IF NOT EXISTS `viewing_requests` (
  `id`              INT NOT NULL AUTO_INCREMENT,
  `customerName`    VARCHAR(255) NOT NULL,
  `customerEmail`   VARCHAR(255) NULL,
  `customerPhone`   VARCHAR(50) NOT NULL,
  `productId`       INT NOT NULL,
  `productName`     VARCHAR(255) NOT NULL,
  `vehicleLink`     TEXT NULL,
  `preferredDate`   DATE NOT NULL,
  `preferredTime`   VARCHAR(20) NULL,
  `notes`           TEXT NULL,
  `status`          ENUM('pending','approved','rescheduled','cancelled') NOT NULL DEFAULT 'pending',
  `rescheduledDate` DATE NULL,
  `rescheduledTime` VARCHAR(20) NULL,
  `adminNote`       TEXT NULL,
  `createdAt`       DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updatedAt`       DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
