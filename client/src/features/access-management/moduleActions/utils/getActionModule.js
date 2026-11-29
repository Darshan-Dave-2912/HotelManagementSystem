// Backend list/detail response mein Module ka data kis key par aata hai ye abhi confirm nahi hai
// (Sequelize alias nahi hai). Asli key pata chalne par yahan sirf wahi rakhna hai.
export function getActionModule(moduleAction) {
  return moduleAction?.modules ?? moduleAction?.Module ?? moduleAction?.module ?? null
}
