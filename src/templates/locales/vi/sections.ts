/**
 * Vietnamese Section Titles and Descriptions
 *
 * Provides localized section metadata for the Vietnamese language.
 *
 * @module templates/locales/vi/sections
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Vietnamese section titles
 * Based on the official arc42 template from vendor/arc42-template/VI
 */
export const SECTION_TITLES: Record<Arc42Section, string> = {
  '01_introduction_and_goals': 'Giới thiệu và mục tiêu',
  '02_architecture_constraints': 'Ràng buộc kiến trúc',
  '03_context_and_scope': 'Ngữ cảnh và phạm vi',
  '04_solution_strategy': 'Chiến lược giải pháp',
  '05_building_block_view': 'Khung nhìn khối xây dựng',
  '06_runtime_view': 'Khung nhìn runtime',
  '07_deployment_view': 'Khung nhìn triển khai',
  '08_concepts': 'Khái niệm xuyên suốt',
  '09_architecture_decisions': 'Quyết định kiến trúc',
  '10_quality_requirements': 'Yêu cầu chất lượng',
  '11_technical_risks': 'Rủi ro và nợ kỹ thuật',
  '12_glossary': 'Bảng thuật ngữ'
};

/**
 * Vietnamese section descriptions
 */
export const SECTION_DESCRIPTIONS: Record<Arc42Section, string> = {
  '01_introduction_and_goals': 'Tổng quan về yêu cầu, mục tiêu chất lượng và các bên liên quan',
  '02_architecture_constraints': 'Ràng buộc kỹ thuật và ràng buộc về tổ chức',
  '03_context_and_scope': 'Ngữ cảnh nghiệp vụ và ngữ cảnh kỹ thuật, các interface bên ngoài',
  '04_solution_strategy': 'Các quyết định mang tính nền tảng và các chiến lược giải pháp',
  '05_building_block_view': 'Phân rã tĩnh của hệ thống',
  '06_runtime_view': 'Hành vi động và các kịch bản chính',
  '07_deployment_view': 'Hạ tầng và cách triển khai',
  '08_concepts': 'Các quy định chung, mang tính nguyên tắc và các ý tưởng giải pháp',
  '09_architecture_decisions': 'Các quyết định quan trọng, tốn kém, có quy mô lớn hoặc nhiều rủi ro',
  '10_quality_requirements': 'Tổng quan về yêu cầu chất lượng và các kịch bản chất lượng',
  '11_technical_risks': 'Các vấn đề, rủi ro và nợ kỹ thuật đã biết',
  '12_glossary': 'Các thuật ngữ nghiệp vụ và kỹ thuật quan trọng'
};

/**
 * Get the Vietnamese title for a section
 */
export function getSectionTitle(section: Arc42Section): string {
  return SECTION_TITLES[section];
}

/**
 * Get the Vietnamese description for a section
 */
export function getSectionDescription(section: Arc42Section): string {
  return SECTION_DESCRIPTIONS[section];
}
