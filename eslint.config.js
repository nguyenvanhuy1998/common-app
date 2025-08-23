const { FlatCompat } = require("@eslint/eslintrc");
const prettierConfig = require("eslint-config-prettier");

// FlatCompat là một lớp tương thích giúp "dịch" các cấu hình ESLint cũ (.eslintrc)
// sang định dạng "flat config" mới.
const compat = new FlatCompat({
  // Sử dụng process.cwd() để lấy đường dẫn thư mục gốc của dự án.
  // Đây là cách làm đúng và ổn định trong môi trường ESLint mới.
  baseDirectory: process.cwd(),
});

module.exports = [
  // Chúng ta sử dụng compat.extends() để tải và dịch cấu hình của Expo.
  ...compat.extends("expo"),

  // Cấu hình của Prettier phải luôn nằm ở cuối cùng để ghi đè các quy tắc định dạng.
  prettierConfig,
];
