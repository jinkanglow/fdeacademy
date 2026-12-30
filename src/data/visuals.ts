import type { Locale } from './curriculum';
import { localize } from './curriculum';

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
}

export function getWorkflowSteps(locale: Locale): WorkflowStep[] {
  return [
    {
      id: 'discover',
      title: localize(locale, 'Discover', '探索发现'),
      description: localize(locale,
        'Identify the real problem through stakeholder interviews, process observation, and inspection of source systems.',
        '通过干系人访谈、流程观察和数据现状评估，识别真实问题。'),
    },
    {
      id: 'understand',
      title: localize(locale, 'Understand', '深入理解'),
      description: localize(locale,
        'Model the business domain, map existing systems, and define measurable success criteria.',
        '建立业务领域模型，梳理现有系统，定义可衡量的成功标准。'),
    },
    {
      id: 'design',
      title: localize(locale, 'Design', '方案设计'),
      description: localize(locale,
        'Architect the solution — select technologies, define data flows, and plan integration with existing infrastructure.',
        '设计解决方案架构——选择技术栈，规划数据流，制定与现有基础设施的集成方案。'),
    },
    {
      id: 'build',
      title: localize(locale, 'Build & Integrate', '构建集成'),
      description: localize(locale,
        'Develop rapidly, integrate with enterprise systems, and validate with real data and real users.',
        '快速开发，与企业系统集成，使用真实数据和真实用户进行验证。'),
    },
    {
      id: 'deliver',
      title: localize(locale, 'Deliver', '交付部署'),
      description: localize(locale,
        'Deploy to production, train users, manage organizational change, and measure business outcomes.',
        '部署到生产环境，培训用户，管理组织变革，衡量业务成果。'),
    },
    {
      id: 'optimize',
      title: localize(locale, 'Optimize', '持续优化'),
      description: localize(locale,
        'Monitor performance, collect feedback, iterate on improvements, and ensure long-term value realization.',
        '监控性能，收集反馈，迭代改进，确保长期价值实现。'),
    },
  ];
}

export interface ArchLayer {
  id: string;
  label: string;
  items: string[];
}

export function getArchLayers(locale: Locale): ArchLayer[] {
  return [
    {
      id: 'presentation',
      label: localize(locale, 'Presentation', '展示层'),
      items: localize(locale,
        'Web UI,Dashboards,Reports,Notifications',
        'Web 界面,仪表盘,报告,通知').split(','),
    },
    {
      id: 'application',
      label: localize(locale, 'Application Logic', '应用逻辑层'),
      items: localize(locale,
        'Business Rules,Workflows,AI/ML Models,API Gateway',
        '业务规则,工作流,AI/ML 模型,API 网关').split(','),
    },
    {
      id: 'integration',
      label: localize(locale, 'Integration', '集成层'),
      items: localize(locale,
        'APIs,Event Streams,ETL Pipelines,Message Brokers',
        'API 接口,事件流,ETL 管道,消息队列').split(','),
    },
    {
      id: 'data',
      label: localize(locale, 'Data', '数据层'),
      items: localize(locale,
        'Databases,Data Warehouse,Object Storage,Data Lake',
        '数据库,数据仓库,对象存储,数据湖').split(','),
    },
    {
      id: 'infrastructure',
      label: localize(locale, 'Infrastructure', '基础设施层'),
      items: localize(locale,
        'Cloud/On-Prem,Networking,Security,Monitoring',
        '云/本地,网络,安全,监控').split(','),
    },
  ];
}

export interface ComparisonRow {
  dimension: string;
  fde: string;
  productEng: string;
}

export function getComparisonRows(locale: Locale): ComparisonRow[] {
  return [
    {
      dimension: localize(locale, 'Work Environment', '工作环境'),
      fde: localize(locale, 'Customer business context', '客户业务场景'),
      productEng: localize(locale, 'Product-centric environment', '通用产品环境'),
    },
    {
      dimension: localize(locale, 'Feedback Source', '反馈来源'),
      fde: localize(locale, 'Customer and on-site operations', '客户与现场运行'),
      productEng: localize(locale, 'Product users and internal teams', '产品用户与内部团队'),
    },
    {
      dimension: localize(locale, 'Engineering Focus', '工程重点'),
      fde: localize(locale, 'Integration, adaptation, delivery', '集成、适配、交付'),
      productEng: localize(locale, 'Reusable features and infrastructure', '可复用功能与基础设施'),
    },
    {
      dimension: localize(locale, 'Success Metric', '成功指标'),
      fde: localize(locale, 'Business outcome delivered', '交付的业务成果'),
      productEng: localize(locale, 'Product adoption and scalability', '产品采纳率与可扩展性'),
    },
    {
      dimension: localize(locale, 'Domain Knowledge', '领域知识'),
      fde: localize(locale, 'Deep, customer-specific', '深入且客户特定'),
      productEng: localize(locale, 'Broad, generalized', '广泛且通用化'),
    },
    {
      dimension: localize(locale, 'Timeline', '时间线'),
      fde: localize(locale, 'Engagement-driven, often weeks', '项目驱动，通常数周'),
      productEng: localize(locale, 'Roadmap-driven, continuous', '路线图驱动，持续进行'),
    },
  ];
}

