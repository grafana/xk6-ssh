/**
 * **SSH extension for k6.**
 *
 * This extension lets k6 tests connect to a host over SSH and run commands on it.
 *
 * @module k6/x/ssh
 *
 * @example
 * ```ts
 * import ssh from "k6/x/ssh";
 *
 * export default function () {
 *   ssh.connect({
 *     username: "sshuser",
 *     host: "localhost",
 *     port: 2222,
 *     rsa_key: "examples/example_rsa",
 *   });
 *   console.log(ssh.run("pwd"));
 * }
 * ```
 */

declare module "k6/x/ssh" {
  /**
   * Options used to establish an SSH connection.
   */
  export interface ConnectionOptions {
    /** Hostname or IP address of the SSH server. */
    host: string;

    /** TCP port of the SSH server. */
    port: number;

    /** SSH username. */
    username: string;

    /**
     * Password for password authentication.
     *
     * When set, password authentication is used and private-key options are ignored.
     */
    password?: string;

    /**
     * PEM-encoded private key contents provided in memory.
     *
     * This takes precedence over `rsa_key` when both are set. It is useful when
     * the key is retrieved at runtime from a secrets manager.
     */
    private_key?: string;

    /**
     * Path to a private key file.
     *
     * Defaults to `$HOME/.ssh/id_rsa` when neither `password` nor `private_key`
     * is provided.
     */
    rsa_key?: string;

    /** Passphrase used to decrypt an encrypted `private_key` or `rsa_key` file. */
    passphrase?: string;
  }

  /**
   * Opens an SSH connection using the provided options.
   *
   * Throws an error if the connection cannot be established or authentication fails.
   *
   * @param options Connection and authentication options.
   */
  export function connect(options: ConnectionOptions): void;

  /**
   * Runs a command on the connected SSH host and returns its standard output.
   *
   * Throws an error if the command cannot be started, exits with a non-zero status,
   * or no connection has been established with {@link connect}.
   *
   * @param command Shell command to execute on the remote host.
   * @returns The command's standard output.
   */
  export function run(command: string): string;

  /** Default export for `import ssh from "k6/x/ssh"`. */
  const _default: {
    connect: typeof connect;
    run: typeof run;
  };

  export default _default;
}
