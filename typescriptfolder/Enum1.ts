let environment="QA";
environment="QAA";
enum Environment{
    QA="QA",
    UAT="UAT",
    PROD="PROD"
}
let env:Environment=Environment.QA;
console.log(env);