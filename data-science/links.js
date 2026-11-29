/*
  Links for the "Code" and "Live app" buttons on the data-science cards.
  Keys are the project slugs in tools/data-science-projects.yml.
  Paste a URL between the quotes once the repository or app is public; while a key is
  missing or empty, its button stays hidden, so nothing breaks. No rebuild needed.
*/
window.PROJECT_LINKS = {
  github: {
    'ecommerce-medallion-databricks': 'https://github.com/pulemoliserr/ecommerce_medallion_analytics',
    'flight-analytics-pipeline': 'https://github.com/pulemoliserr/airline-analytics-snowflake',
    'frontline-rag-assistant': 'https://github.com/pulemoliserr/thameslink-on-premise-chatbot',
    'edgefit-activity-recognition': 'https://github.com/pulemoliserr/edge-fit',
    'hr-attrition-analytics': 'https://github.com/pulemoliserr/hr-analytics-',
    'waze-churn-prediction': 'https://github.com/pulemoliserr/waze_churn',
    'credit-default-risk': 'https://github.com/pulemoliserr/credit-default-risk-app',
    'secom-fault-detection': 'https://github.com/pulemoliserr/secom-yield-optimization',
    'google-merchandise-store': 'https://github.com/pulemoliserr/gms_dataset',
    'tiktok-claim-classification': 'https://github.com/pulemoliserr/tik_tok_opinion_vs_claim',
    'nyc-tlc-driver-yield': 'https://github.com/pulemoliserr/automatidata_nyc_taxi_dataset',
  },
  demo: {
    'hr-attrition-analytics': 'https://sqc2ym-pule-molise.shinyapps.io/hr-attrition-analytics/',
  },
};
