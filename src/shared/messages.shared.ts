const messageFactory = (message: messages, msgParams?: string[]): string => {
  let newMsg: string = message as unknown as string;
  if (msgParams && msgParams.length > 0) {
    msgParams.forEach((val, key) => {
      newMsg = newMsg.split(`ARG${key}`).join(val?.toString());
    });
  }
  return newMsg;
};

const enum messages {
  /*Success messages : Start with Sn*/
  S1 = `Nodes is listening on ARG0.`,
  S2 = `Nodes is up and running.`,
  S3 = `Nodes is up & running, Database is up & running.`,
  S4 = `Connected to MSSQL server!`,
  S5 = `Success.`,
  S6 = `Connected to websocket server!`,
  S7 = `User with id ARG0 connected to auth namespace`,

  /*Warning messages : Start with Wn*/
  W1 = `Please provide a valid ARG0!`,
  W2 = `ARG0 should not be empty!`,
  W3 = `ARG0 should be a numeric value!`,
  W4 = `ARG0 should be a positive integer and greater than zero.`,
  W5 = `ARG0 should be a string value.`,
  W6 = `ARG0 should not exceed more than ARG1 characters.`,
  W7 = `ARG0 should be a integer value.`,
  W8 = `ARG0 not found.`,
  W9 = `Start date cannot be greater than ARG0.`,
  W10 = `ARG0 cannot special character ARG1.`,

  /*Error messages : Start with En*/
  E1 = `Nodes start failed! :: ARG0.`,
  E2 = `Oops! An error occurred while processing your request.`,
  E3 = `Unauthorized request! The provided token is empty or invalid.`,
  E4 = `An error occurred while establishing connection to MSSQL server! (ERROR :: ARG0).`,
  E5 = `MSSQL database connection disconnected through app termination!`,
  E6 = `Error closing MSSQL database connection! (ERROR :: ARG0)!`,
  E7 = `We regret to inform you that an error occurred while authenticating your credentials. Please retry the authentication process!`,
  E8 = `Unauthorized request!`,
  E9 = `Invalid request!`,
  E10 = `Invalid headers/content-format!`,
  E11 = `Forbidden request! The provided token do not have access to this resource 'ARG0'.`,
  E12 = `An error occurred while establishing connection to websocket server : ARG0`
}

export { messageFactory, messages };
