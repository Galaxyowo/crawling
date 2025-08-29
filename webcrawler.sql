-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th8 21, 2025 lúc 06:05 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `webcrawler`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categorized_data`
--

CREATE TABLE `categorized_data` (
  `Id` int(11) NOT NULL,
  `DataCategoryId` int(11) NOT NULL,
  `CrawlConfigId` bigint(20) NOT NULL,
  `CreatedAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `classnameitems`
--

CREATE TABLE `classnameitems` (
  `Id` bigint(20) NOT NULL,
  `CrawlId` bigint(20) NOT NULL,
  `Label` longtext NOT NULL,
  `Classname` longtext NOT NULL,
  `CreatedAt` datetime(6) NOT NULL,
  `CategoryId` int(11) NOT NULL,
  `CrawlConfigId` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `classnameitems`
--
--------------------------------------------

--
-- Cấu trúc bảng cho bảng `crawlingcategories`
--

CREATE TABLE `crawlingcategories` (
  `Id` int(11) NOT NULL,
  `Name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `crawlingcategories`
--


-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `crawl_config`
--

CREATE TABLE `crawl_config` (
  `Id` bigint(20) NOT NULL,
  `Url` varchar(500) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `CategoryId` int(11) DEFAULT NULL,
  `DataCategoryId` int(11) DEFAULT NULL,
  `TotalData` int(11) DEFAULT NULL,
  `CreatedAt` datetime DEFAULT current_timestamp(),
  `UpdatedAt` datetime DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `crawl_config`
------------------------------------------------

--
-- Cấu trúc bảng cho bảng `data_categories`
--

CREATE TABLE `data_categories` (
  `Id` int(11) NOT NULL,
  `Name` varchar(255) NOT NULL,
  `totalPages` int(11) DEFAULT 0,
  `CreatedAt` datetime DEFAULT current_timestamp(),
  `UpdatedAt` datetime DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `data_categories`
--

INSERT INTO `data_categories` (`Id`, `Name`, `totalPages`, `CreatedAt`, `UpdatedAt`) VALUES
(10, 'a', 0, '2025-08-19 17:06:51', '2025-08-19 17:07:51'),
(11, 'Tour', 0, '2025-08-20 02:43:48', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product`
--

CREATE TABLE `product` (
  `Id` int(11) NOT NULL,
  `CrawlingId` int(11) NOT NULL,
  `Url` varchar(255) NOT NULL DEFAULT '',
  `Name` varchar(255) NOT NULL DEFAULT '',
  `Price` varchar(20) NOT NULL DEFAULT '0.00',
  `CreatedAt` datetime NOT NULL DEFAULT current_timestamp(),
  `UpdatedAt` datetime DEFAULT NULL,
  `Description` text NOT NULL,
  `ImageUrl` varchar(255) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `product`
--
--
-- Cấu trúc bảng cho bảng `product_metadata`
--

CREATE TABLE `product_metadata` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `meta_key` varchar(255) NOT NULL,
  `meta_value` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `__efmigrationshistory`
--

CREATE TABLE `__efmigrationshistory` (
  `MigrationId` varchar(150) NOT NULL,
  `ProductVersion` varchar(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `categorized_data`
--
ALTER TABLE `categorized_data`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `FK_CategorizedData_DataCategory` (`DataCategoryId`),
  ADD KEY `FK_CategorizedData_CrawlConfig` (`CrawlConfigId`);

--
-- Chỉ mục cho bảng `classnameitems`
--
ALTER TABLE `classnameitems`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `FK_ClassNameItems_CrawlConfig` (`CrawlConfigId`);

--
-- Chỉ mục cho bảng `crawlingcategories`
--
ALTER TABLE `crawlingcategories`
  ADD PRIMARY KEY (`Id`);

--
-- Chỉ mục cho bảng `crawl_config`
--
ALTER TABLE `crawl_config`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `CategoryId` (`CategoryId`),
  ADD KEY `fk_crawl_config_data_category` (`DataCategoryId`);

--
-- Chỉ mục cho bảng `data_categories`
--
ALTER TABLE `data_categories`
  ADD PRIMARY KEY (`Id`);

--
-- Chỉ mục cho bảng `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`Id`);

--
-- Chỉ mục cho bảng `product_metadata`
--
ALTER TABLE `product_metadata`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_product_metadata_product` (`product_id`);

--
-- Chỉ mục cho bảng `__efmigrationshistory`
--
ALTER TABLE `__efmigrationshistory`
  ADD PRIMARY KEY (`MigrationId`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `categorized_data`
--
ALTER TABLE `categorized_data`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `classnameitems`
--
ALTER TABLE `classnameitems`
  MODIFY `Id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=182;

--
-- AUTO_INCREMENT cho bảng `crawlingcategories`
--
ALTER TABLE `crawlingcategories`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `crawl_config`
--
ALTER TABLE `crawl_config`
  MODIFY `Id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT cho bảng `data_categories`
--
ALTER TABLE `data_categories`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `product`
--
ALTER TABLE `product`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=76;

--
-- AUTO_INCREMENT cho bảng `product_metadata`
--
ALTER TABLE `product_metadata`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `categorized_data`
--
ALTER TABLE `categorized_data`
  ADD CONSTRAINT `FK_CategorizedData_CrawlConfig` FOREIGN KEY (`CrawlConfigId`) REFERENCES `crawl_config` (`Id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `FK_CategorizedData_DataCategory` FOREIGN KEY (`DataCategoryId`) REFERENCES `data_categories` (`Id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `classnameitems`
--
ALTER TABLE `classnameitems`
  ADD CONSTRAINT `FK_ClassNameItems_CrawlConfig` FOREIGN KEY (`CrawlConfigId`) REFERENCES `crawl_config` (`Id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `crawl_config`
--
ALTER TABLE `crawl_config`
  ADD CONSTRAINT `crawl_config_ibfk_1` FOREIGN KEY (`CategoryId`) REFERENCES `crawlingcategories` (`Id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_crawl_config_data_category` FOREIGN KEY (`DataCategoryId`) REFERENCES `data_categories` (`Id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `product_metadata`
--
ALTER TABLE `product_metadata`
  ADD CONSTRAINT `fk_product_metadata_product` FOREIGN KEY (`product_id`) REFERENCES `product` (`Id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
