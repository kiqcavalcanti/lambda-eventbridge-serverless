exports.handler = async (event, context) => {
  console.log(new Date().toISOString(), "rodou")
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Execução realizada com sucesso!!!",
      timestamp: new Date().toISOString(),
      stage: process.env.STAGE,
    }),
  }
}