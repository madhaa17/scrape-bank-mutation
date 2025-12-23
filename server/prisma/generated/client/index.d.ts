
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model Bank
 * 
 */
export type Bank = $Result.DefaultSelection<Prisma.$BankPayload>
/**
 * Model ScrapingSession
 * 
 */
export type ScrapingSession = $Result.DefaultSelection<Prisma.$ScrapingSessionPayload>
/**
 * Model SessionStep
 * 
 */
export type SessionStep = $Result.DefaultSelection<Prisma.$SessionStepPayload>
/**
 * Model ScrapedTransaction
 * 
 */
export type ScrapedTransaction = $Result.DefaultSelection<Prisma.$ScrapedTransactionPayload>
/**
 * Model ScrapedBalance
 * 
 */
export type ScrapedBalance = $Result.DefaultSelection<Prisma.$ScrapedBalancePayload>
/**
 * Model BankMutation
 * 
 */
export type BankMutation = $Result.DefaultSelection<Prisma.$BankMutationPayload>
/**
 * Model Report
 * 
 */
export type Report = $Result.DefaultSelection<Prisma.$ReportPayload>
/**
 * Model ActivityLog
 * 
 */
export type ActivityLog = $Result.DefaultSelection<Prisma.$ActivityLogPayload>
/**
 * Model WebhookConfig
 * 
 */
export type WebhookConfig = $Result.DefaultSelection<Prisma.$WebhookConfigPayload>
/**
 * Model WebhookEvent
 * 
 */
export type WebhookEvent = $Result.DefaultSelection<Prisma.$WebhookEventPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  ADMIN: 'ADMIN',
  CLIENT: 'CLIENT'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const SessionStatus: {
  CREATED: 'CREATED',
  BANK_SELECTED: 'BANK_SELECTED',
  LAUNCHING: 'LAUNCHING',
  LAUNCHED: 'LAUNCHED',
  LOGIN_PENDING: 'LOGIN_PENDING',
  LOGGED_IN: 'LOGGED_IN',
  SCRAPING: 'SCRAPING',
  MUTATION_PENDING: 'MUTATION_PENDING',
  MUTATION_DONE: 'MUTATION_DONE',
  GENERATING_REPORT: 'GENERATING_REPORT',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  EXPIRED: 'EXPIRED'
};

export type SessionStatus = (typeof SessionStatus)[keyof typeof SessionStatus]


export const StepStatus: {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  SKIPPED: 'SKIPPED'
};

export type StepStatus = (typeof StepStatus)[keyof typeof StepStatus]


export const MutationType: {
  TRANSFER: 'TRANSFER',
  PAYMENT: 'PAYMENT',
  TOPUP: 'TOPUP',
  OTHER: 'OTHER'
};

export type MutationType = (typeof MutationType)[keyof typeof MutationType]


export const MutationStatus: {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED'
};

export type MutationStatus = (typeof MutationStatus)[keyof typeof MutationStatus]


export const ReportFormat: {
  PDF: 'PDF',
  EXCEL: 'EXCEL',
  CSV: 'CSV',
  JSON: 'JSON'
};

export type ReportFormat = (typeof ReportFormat)[keyof typeof ReportFormat]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type SessionStatus = $Enums.SessionStatus

export const SessionStatus: typeof $Enums.SessionStatus

export type StepStatus = $Enums.StepStatus

export const StepStatus: typeof $Enums.StepStatus

export type MutationType = $Enums.MutationType

export const MutationType: typeof $Enums.MutationType

export type MutationStatus = $Enums.MutationStatus

export const MutationStatus: typeof $Enums.MutationStatus

export type ReportFormat = $Enums.ReportFormat

export const ReportFormat: typeof $Enums.ReportFormat

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bank`: Exposes CRUD operations for the **Bank** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Banks
    * const banks = await prisma.bank.findMany()
    * ```
    */
  get bank(): Prisma.BankDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.scrapingSession`: Exposes CRUD operations for the **ScrapingSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ScrapingSessions
    * const scrapingSessions = await prisma.scrapingSession.findMany()
    * ```
    */
  get scrapingSession(): Prisma.ScrapingSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sessionStep`: Exposes CRUD operations for the **SessionStep** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SessionSteps
    * const sessionSteps = await prisma.sessionStep.findMany()
    * ```
    */
  get sessionStep(): Prisma.SessionStepDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.scrapedTransaction`: Exposes CRUD operations for the **ScrapedTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ScrapedTransactions
    * const scrapedTransactions = await prisma.scrapedTransaction.findMany()
    * ```
    */
  get scrapedTransaction(): Prisma.ScrapedTransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.scrapedBalance`: Exposes CRUD operations for the **ScrapedBalance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ScrapedBalances
    * const scrapedBalances = await prisma.scrapedBalance.findMany()
    * ```
    */
  get scrapedBalance(): Prisma.ScrapedBalanceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bankMutation`: Exposes CRUD operations for the **BankMutation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BankMutations
    * const bankMutations = await prisma.bankMutation.findMany()
    * ```
    */
  get bankMutation(): Prisma.BankMutationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.report`: Exposes CRUD operations for the **Report** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reports
    * const reports = await prisma.report.findMany()
    * ```
    */
  get report(): Prisma.ReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.activityLog`: Exposes CRUD operations for the **ActivityLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ActivityLogs
    * const activityLogs = await prisma.activityLog.findMany()
    * ```
    */
  get activityLog(): Prisma.ActivityLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.webhookConfig`: Exposes CRUD operations for the **WebhookConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WebhookConfigs
    * const webhookConfigs = await prisma.webhookConfig.findMany()
    * ```
    */
  get webhookConfig(): Prisma.WebhookConfigDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.webhookEvent`: Exposes CRUD operations for the **WebhookEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WebhookEvents
    * const webhookEvents = await prisma.webhookEvent.findMany()
    * ```
    */
  get webhookEvent(): Prisma.WebhookEventDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.2.0
   * Query Engine version: 0c8ef2ce45c83248ab3df073180d5eda9e8be7a3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Session: 'Session',
    Bank: 'Bank',
    ScrapingSession: 'ScrapingSession',
    SessionStep: 'SessionStep',
    ScrapedTransaction: 'ScrapedTransaction',
    ScrapedBalance: 'ScrapedBalance',
    BankMutation: 'BankMutation',
    Report: 'Report',
    ActivityLog: 'ActivityLog',
    WebhookConfig: 'WebhookConfig',
    WebhookEvent: 'WebhookEvent'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "session" | "bank" | "scrapingSession" | "sessionStep" | "scrapedTransaction" | "scrapedBalance" | "bankMutation" | "report" | "activityLog" | "webhookConfig" | "webhookEvent"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      Bank: {
        payload: Prisma.$BankPayload<ExtArgs>
        fields: Prisma.BankFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BankFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BankFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>
          }
          findFirst: {
            args: Prisma.BankFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BankFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>
          }
          findMany: {
            args: Prisma.BankFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>[]
          }
          create: {
            args: Prisma.BankCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>
          }
          createMany: {
            args: Prisma.BankCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BankCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>[]
          }
          delete: {
            args: Prisma.BankDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>
          }
          update: {
            args: Prisma.BankUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>
          }
          deleteMany: {
            args: Prisma.BankDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BankUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BankUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>[]
          }
          upsert: {
            args: Prisma.BankUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankPayload>
          }
          aggregate: {
            args: Prisma.BankAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBank>
          }
          groupBy: {
            args: Prisma.BankGroupByArgs<ExtArgs>
            result: $Utils.Optional<BankGroupByOutputType>[]
          }
          count: {
            args: Prisma.BankCountArgs<ExtArgs>
            result: $Utils.Optional<BankCountAggregateOutputType> | number
          }
        }
      }
      ScrapingSession: {
        payload: Prisma.$ScrapingSessionPayload<ExtArgs>
        fields: Prisma.ScrapingSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ScrapingSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ScrapingSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>
          }
          findFirst: {
            args: Prisma.ScrapingSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ScrapingSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>
          }
          findMany: {
            args: Prisma.ScrapingSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>[]
          }
          create: {
            args: Prisma.ScrapingSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>
          }
          createMany: {
            args: Prisma.ScrapingSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ScrapingSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>[]
          }
          delete: {
            args: Prisma.ScrapingSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>
          }
          update: {
            args: Prisma.ScrapingSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>
          }
          deleteMany: {
            args: Prisma.ScrapingSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ScrapingSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ScrapingSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>[]
          }
          upsert: {
            args: Prisma.ScrapingSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapingSessionPayload>
          }
          aggregate: {
            args: Prisma.ScrapingSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateScrapingSession>
          }
          groupBy: {
            args: Prisma.ScrapingSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ScrapingSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ScrapingSessionCountArgs<ExtArgs>
            result: $Utils.Optional<ScrapingSessionCountAggregateOutputType> | number
          }
        }
      }
      SessionStep: {
        payload: Prisma.$SessionStepPayload<ExtArgs>
        fields: Prisma.SessionStepFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionStepFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionStepFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>
          }
          findFirst: {
            args: Prisma.SessionStepFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionStepFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>
          }
          findMany: {
            args: Prisma.SessionStepFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>[]
          }
          create: {
            args: Prisma.SessionStepCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>
          }
          createMany: {
            args: Prisma.SessionStepCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionStepCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>[]
          }
          delete: {
            args: Prisma.SessionStepDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>
          }
          update: {
            args: Prisma.SessionStepUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>
          }
          deleteMany: {
            args: Prisma.SessionStepDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionStepUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionStepUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>[]
          }
          upsert: {
            args: Prisma.SessionStepUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionStepPayload>
          }
          aggregate: {
            args: Prisma.SessionStepAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSessionStep>
          }
          groupBy: {
            args: Prisma.SessionStepGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionStepGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionStepCountArgs<ExtArgs>
            result: $Utils.Optional<SessionStepCountAggregateOutputType> | number
          }
        }
      }
      ScrapedTransaction: {
        payload: Prisma.$ScrapedTransactionPayload<ExtArgs>
        fields: Prisma.ScrapedTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ScrapedTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ScrapedTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>
          }
          findFirst: {
            args: Prisma.ScrapedTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ScrapedTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>
          }
          findMany: {
            args: Prisma.ScrapedTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>[]
          }
          create: {
            args: Prisma.ScrapedTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>
          }
          createMany: {
            args: Prisma.ScrapedTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ScrapedTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>[]
          }
          delete: {
            args: Prisma.ScrapedTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>
          }
          update: {
            args: Prisma.ScrapedTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>
          }
          deleteMany: {
            args: Prisma.ScrapedTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ScrapedTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ScrapedTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>[]
          }
          upsert: {
            args: Prisma.ScrapedTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedTransactionPayload>
          }
          aggregate: {
            args: Prisma.ScrapedTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateScrapedTransaction>
          }
          groupBy: {
            args: Prisma.ScrapedTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ScrapedTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ScrapedTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<ScrapedTransactionCountAggregateOutputType> | number
          }
        }
      }
      ScrapedBalance: {
        payload: Prisma.$ScrapedBalancePayload<ExtArgs>
        fields: Prisma.ScrapedBalanceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ScrapedBalanceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ScrapedBalanceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>
          }
          findFirst: {
            args: Prisma.ScrapedBalanceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ScrapedBalanceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>
          }
          findMany: {
            args: Prisma.ScrapedBalanceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>[]
          }
          create: {
            args: Prisma.ScrapedBalanceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>
          }
          createMany: {
            args: Prisma.ScrapedBalanceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ScrapedBalanceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>[]
          }
          delete: {
            args: Prisma.ScrapedBalanceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>
          }
          update: {
            args: Prisma.ScrapedBalanceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>
          }
          deleteMany: {
            args: Prisma.ScrapedBalanceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ScrapedBalanceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ScrapedBalanceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>[]
          }
          upsert: {
            args: Prisma.ScrapedBalanceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScrapedBalancePayload>
          }
          aggregate: {
            args: Prisma.ScrapedBalanceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateScrapedBalance>
          }
          groupBy: {
            args: Prisma.ScrapedBalanceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ScrapedBalanceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ScrapedBalanceCountArgs<ExtArgs>
            result: $Utils.Optional<ScrapedBalanceCountAggregateOutputType> | number
          }
        }
      }
      BankMutation: {
        payload: Prisma.$BankMutationPayload<ExtArgs>
        fields: Prisma.BankMutationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BankMutationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BankMutationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>
          }
          findFirst: {
            args: Prisma.BankMutationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BankMutationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>
          }
          findMany: {
            args: Prisma.BankMutationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>[]
          }
          create: {
            args: Prisma.BankMutationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>
          }
          createMany: {
            args: Prisma.BankMutationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BankMutationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>[]
          }
          delete: {
            args: Prisma.BankMutationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>
          }
          update: {
            args: Prisma.BankMutationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>
          }
          deleteMany: {
            args: Prisma.BankMutationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BankMutationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BankMutationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>[]
          }
          upsert: {
            args: Prisma.BankMutationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankMutationPayload>
          }
          aggregate: {
            args: Prisma.BankMutationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBankMutation>
          }
          groupBy: {
            args: Prisma.BankMutationGroupByArgs<ExtArgs>
            result: $Utils.Optional<BankMutationGroupByOutputType>[]
          }
          count: {
            args: Prisma.BankMutationCountArgs<ExtArgs>
            result: $Utils.Optional<BankMutationCountAggregateOutputType> | number
          }
        }
      }
      Report: {
        payload: Prisma.$ReportPayload<ExtArgs>
        fields: Prisma.ReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findFirst: {
            args: Prisma.ReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findMany: {
            args: Prisma.ReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          create: {
            args: Prisma.ReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          createMany: {
            args: Prisma.ReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          delete: {
            args: Prisma.ReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          update: {
            args: Prisma.ReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          deleteMany: {
            args: Prisma.ReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          upsert: {
            args: Prisma.ReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          aggregate: {
            args: Prisma.ReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReport>
          }
          groupBy: {
            args: Prisma.ReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReportCountArgs<ExtArgs>
            result: $Utils.Optional<ReportCountAggregateOutputType> | number
          }
        }
      }
      ActivityLog: {
        payload: Prisma.$ActivityLogPayload<ExtArgs>
        fields: Prisma.ActivityLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ActivityLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ActivityLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          findFirst: {
            args: Prisma.ActivityLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ActivityLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          findMany: {
            args: Prisma.ActivityLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          create: {
            args: Prisma.ActivityLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          createMany: {
            args: Prisma.ActivityLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ActivityLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          delete: {
            args: Prisma.ActivityLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          update: {
            args: Prisma.ActivityLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          deleteMany: {
            args: Prisma.ActivityLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ActivityLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ActivityLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>[]
          }
          upsert: {
            args: Prisma.ActivityLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivityLogPayload>
          }
          aggregate: {
            args: Prisma.ActivityLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateActivityLog>
          }
          groupBy: {
            args: Prisma.ActivityLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ActivityLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ActivityLogCountArgs<ExtArgs>
            result: $Utils.Optional<ActivityLogCountAggregateOutputType> | number
          }
        }
      }
      WebhookConfig: {
        payload: Prisma.$WebhookConfigPayload<ExtArgs>
        fields: Prisma.WebhookConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WebhookConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WebhookConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>
          }
          findFirst: {
            args: Prisma.WebhookConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WebhookConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>
          }
          findMany: {
            args: Prisma.WebhookConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>[]
          }
          create: {
            args: Prisma.WebhookConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>
          }
          createMany: {
            args: Prisma.WebhookConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WebhookConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>[]
          }
          delete: {
            args: Prisma.WebhookConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>
          }
          update: {
            args: Prisma.WebhookConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>
          }
          deleteMany: {
            args: Prisma.WebhookConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WebhookConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WebhookConfigUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>[]
          }
          upsert: {
            args: Prisma.WebhookConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookConfigPayload>
          }
          aggregate: {
            args: Prisma.WebhookConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWebhookConfig>
          }
          groupBy: {
            args: Prisma.WebhookConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<WebhookConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.WebhookConfigCountArgs<ExtArgs>
            result: $Utils.Optional<WebhookConfigCountAggregateOutputType> | number
          }
        }
      }
      WebhookEvent: {
        payload: Prisma.$WebhookEventPayload<ExtArgs>
        fields: Prisma.WebhookEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WebhookEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WebhookEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          findFirst: {
            args: Prisma.WebhookEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WebhookEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          findMany: {
            args: Prisma.WebhookEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          create: {
            args: Prisma.WebhookEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          createMany: {
            args: Prisma.WebhookEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WebhookEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          delete: {
            args: Prisma.WebhookEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          update: {
            args: Prisma.WebhookEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          deleteMany: {
            args: Prisma.WebhookEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WebhookEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WebhookEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          upsert: {
            args: Prisma.WebhookEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          aggregate: {
            args: Prisma.WebhookEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWebhookEvent>
          }
          groupBy: {
            args: Prisma.WebhookEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<WebhookEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.WebhookEventCountArgs<ExtArgs>
            result: $Utils.Optional<WebhookEventCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    session?: SessionOmit
    bank?: BankOmit
    scrapingSession?: ScrapingSessionOmit
    sessionStep?: SessionStepOmit
    scrapedTransaction?: ScrapedTransactionOmit
    scrapedBalance?: ScrapedBalanceOmit
    bankMutation?: BankMutationOmit
    report?: ReportOmit
    activityLog?: ActivityLogOmit
    webhookConfig?: WebhookConfigOmit
    webhookEvent?: WebhookEventOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    sessions: number
    scrapingSessions: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs
    scrapingSessions?: boolean | UserCountOutputTypeCountScrapingSessionsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountScrapingSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapingSessionWhereInput
  }


  /**
   * Count Type BankCountOutputType
   */

  export type BankCountOutputType = {
    scrapingSessions: number
  }

  export type BankCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSessions?: boolean | BankCountOutputTypeCountScrapingSessionsArgs
  }

  // Custom InputTypes
  /**
   * BankCountOutputType without action
   */
  export type BankCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankCountOutputType
     */
    select?: BankCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BankCountOutputType without action
   */
  export type BankCountOutputTypeCountScrapingSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapingSessionWhereInput
  }


  /**
   * Count Type ScrapingSessionCountOutputType
   */

  export type ScrapingSessionCountOutputType = {
    steps: number
    transactions: number
    balances: number
    mutations: number
  }

  export type ScrapingSessionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    steps?: boolean | ScrapingSessionCountOutputTypeCountStepsArgs
    transactions?: boolean | ScrapingSessionCountOutputTypeCountTransactionsArgs
    balances?: boolean | ScrapingSessionCountOutputTypeCountBalancesArgs
    mutations?: boolean | ScrapingSessionCountOutputTypeCountMutationsArgs
  }

  // Custom InputTypes
  /**
   * ScrapingSessionCountOutputType without action
   */
  export type ScrapingSessionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSessionCountOutputType
     */
    select?: ScrapingSessionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ScrapingSessionCountOutputType without action
   */
  export type ScrapingSessionCountOutputTypeCountStepsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionStepWhereInput
  }

  /**
   * ScrapingSessionCountOutputType without action
   */
  export type ScrapingSessionCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapedTransactionWhereInput
  }

  /**
   * ScrapingSessionCountOutputType without action
   */
  export type ScrapingSessionCountOutputTypeCountBalancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapedBalanceWhereInput
  }

  /**
   * ScrapingSessionCountOutputType without action
   */
  export type ScrapingSessionCountOutputTypeCountMutationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BankMutationWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    name: string | null
    role: $Enums.UserRole | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    name: string | null
    role: $Enums.UserRole | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    name: number
    role: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    name?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string
    name: string | null
    role: $Enums.UserRole
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    scrapingSessions?: boolean | User$scrapingSessionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    name?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "name" | "role" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | User$sessionsArgs<ExtArgs>
    scrapingSessions?: boolean | User$scrapingSessionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      sessions: Prisma.$SessionPayload<ExtArgs>[]
      scrapingSessions: Prisma.$ScrapingSessionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      name: string | null
      role: $Enums.UserRole
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sessions<T extends User$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    scrapingSessions<T extends User$scrapingSessionsArgs<ExtArgs> = {}>(args?: Subset<T, User$scrapingSessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly isActive: FieldRef<"User", 'Boolean'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.sessions
   */
  export type User$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    cursor?: SessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * User.scrapingSessions
   */
  export type User$scrapingSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    where?: ScrapingSessionWhereInput
    orderBy?: ScrapingSessionOrderByWithRelationInput | ScrapingSessionOrderByWithRelationInput[]
    cursor?: ScrapingSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScrapingSessionScalarFieldEnum | ScrapingSessionScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    token: string | null
    refreshToken: string | null
    ipAddress: string | null
    userAgent: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    token: string | null
    refreshToken: string | null
    ipAddress: string | null
    userAgent: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    userId: number
    token: number
    refreshToken: number
    ipAddress: number
    userAgent: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type SessionMinAggregateInputType = {
    id?: true
    userId?: true
    token?: true
    refreshToken?: true
    ipAddress?: true
    userAgent?: true
    expiresAt?: true
    createdAt?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    userId?: true
    token?: true
    refreshToken?: true
    ipAddress?: true
    userAgent?: true
    expiresAt?: true
    createdAt?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    userId?: true
    token?: true
    refreshToken?: true
    ipAddress?: true
    userAgent?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    userId: string
    token: string
    refreshToken: string | null
    ipAddress: string | null
    userAgent: string | null
    expiresAt: Date
    createdAt: Date
    _count: SessionCountAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    token?: boolean
    refreshToken?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    token?: boolean
    refreshToken?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    token?: boolean
    refreshToken?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    userId?: boolean
    token?: boolean
    refreshToken?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "token" | "refreshToken" | "ipAddress" | "userAgent" | "expiresAt" | "createdAt", ExtArgs["result"]["session"]>
  export type SessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      token: string
      refreshToken: string | null
      ipAddress: string | null
      userAgent: string | null
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'String'>
    readonly token: FieldRef<"Session", 'String'>
    readonly refreshToken: FieldRef<"Session", 'String'>
    readonly ipAddress: FieldRef<"Session", 'String'>
    readonly userAgent: FieldRef<"Session", 'String'>
    readonly expiresAt: FieldRef<"Session", 'DateTime'>
    readonly createdAt: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionInclude<ExtArgs> | null
  }


  /**
   * Model Bank
   */

  export type AggregateBank = {
    _count: BankCountAggregateOutputType | null
    _min: BankMinAggregateOutputType | null
    _max: BankMaxAggregateOutputType | null
  }

  export type BankMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    logoUrl: string | null
    loginUrl: string | null
    baseUrl: string | null
    supportsBalance: boolean | null
    supportsTransactions: boolean | null
    supportsMutation: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BankMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    logoUrl: string | null
    loginUrl: string | null
    baseUrl: string | null
    supportsBalance: boolean | null
    supportsTransactions: boolean | null
    supportsMutation: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BankCountAggregateOutputType = {
    id: number
    code: number
    name: number
    logoUrl: number
    loginUrl: number
    baseUrl: number
    selectors: number
    supportsBalance: number
    supportsTransactions: number
    supportsMutation: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BankMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    logoUrl?: true
    loginUrl?: true
    baseUrl?: true
    supportsBalance?: true
    supportsTransactions?: true
    supportsMutation?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BankMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    logoUrl?: true
    loginUrl?: true
    baseUrl?: true
    supportsBalance?: true
    supportsTransactions?: true
    supportsMutation?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BankCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    logoUrl?: true
    loginUrl?: true
    baseUrl?: true
    selectors?: true
    supportsBalance?: true
    supportsTransactions?: true
    supportsMutation?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BankAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bank to aggregate.
     */
    where?: BankWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Banks to fetch.
     */
    orderBy?: BankOrderByWithRelationInput | BankOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BankWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Banks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Banks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Banks
    **/
    _count?: true | BankCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BankMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BankMaxAggregateInputType
  }

  export type GetBankAggregateType<T extends BankAggregateArgs> = {
        [P in keyof T & keyof AggregateBank]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBank[P]>
      : GetScalarType<T[P], AggregateBank[P]>
  }




  export type BankGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BankWhereInput
    orderBy?: BankOrderByWithAggregationInput | BankOrderByWithAggregationInput[]
    by: BankScalarFieldEnum[] | BankScalarFieldEnum
    having?: BankScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BankCountAggregateInputType | true
    _min?: BankMinAggregateInputType
    _max?: BankMaxAggregateInputType
  }

  export type BankGroupByOutputType = {
    id: string
    code: string
    name: string
    logoUrl: string | null
    loginUrl: string
    baseUrl: string
    selectors: JsonValue
    supportsBalance: boolean
    supportsTransactions: boolean
    supportsMutation: boolean
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: BankCountAggregateOutputType | null
    _min: BankMinAggregateOutputType | null
    _max: BankMaxAggregateOutputType | null
  }

  type GetBankGroupByPayload<T extends BankGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BankGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BankGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BankGroupByOutputType[P]>
            : GetScalarType<T[P], BankGroupByOutputType[P]>
        }
      >
    >


  export type BankSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    logoUrl?: boolean
    loginUrl?: boolean
    baseUrl?: boolean
    selectors?: boolean
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    scrapingSessions?: boolean | Bank$scrapingSessionsArgs<ExtArgs>
    _count?: boolean | BankCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bank"]>

  export type BankSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    logoUrl?: boolean
    loginUrl?: boolean
    baseUrl?: boolean
    selectors?: boolean
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bank"]>

  export type BankSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    logoUrl?: boolean
    loginUrl?: boolean
    baseUrl?: boolean
    selectors?: boolean
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bank"]>

  export type BankSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    logoUrl?: boolean
    loginUrl?: boolean
    baseUrl?: boolean
    selectors?: boolean
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BankOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "logoUrl" | "loginUrl" | "baseUrl" | "selectors" | "supportsBalance" | "supportsTransactions" | "supportsMutation" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["bank"]>
  export type BankInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSessions?: boolean | Bank$scrapingSessionsArgs<ExtArgs>
    _count?: boolean | BankCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BankIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type BankIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $BankPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bank"
    objects: {
      scrapingSessions: Prisma.$ScrapingSessionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      name: string
      logoUrl: string | null
      loginUrl: string
      baseUrl: string
      selectors: Prisma.JsonValue
      supportsBalance: boolean
      supportsTransactions: boolean
      supportsMutation: boolean
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["bank"]>
    composites: {}
  }

  type BankGetPayload<S extends boolean | null | undefined | BankDefaultArgs> = $Result.GetResult<Prisma.$BankPayload, S>

  type BankCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BankFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BankCountAggregateInputType | true
    }

  export interface BankDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bank'], meta: { name: 'Bank' } }
    /**
     * Find zero or one Bank that matches the filter.
     * @param {BankFindUniqueArgs} args - Arguments to find a Bank
     * @example
     * // Get one Bank
     * const bank = await prisma.bank.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BankFindUniqueArgs>(args: SelectSubset<T, BankFindUniqueArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Bank that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BankFindUniqueOrThrowArgs} args - Arguments to find a Bank
     * @example
     * // Get one Bank
     * const bank = await prisma.bank.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BankFindUniqueOrThrowArgs>(args: SelectSubset<T, BankFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bank that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankFindFirstArgs} args - Arguments to find a Bank
     * @example
     * // Get one Bank
     * const bank = await prisma.bank.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BankFindFirstArgs>(args?: SelectSubset<T, BankFindFirstArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bank that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankFindFirstOrThrowArgs} args - Arguments to find a Bank
     * @example
     * // Get one Bank
     * const bank = await prisma.bank.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BankFindFirstOrThrowArgs>(args?: SelectSubset<T, BankFindFirstOrThrowArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Banks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Banks
     * const banks = await prisma.bank.findMany()
     * 
     * // Get first 10 Banks
     * const banks = await prisma.bank.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bankWithIdOnly = await prisma.bank.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BankFindManyArgs>(args?: SelectSubset<T, BankFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Bank.
     * @param {BankCreateArgs} args - Arguments to create a Bank.
     * @example
     * // Create one Bank
     * const Bank = await prisma.bank.create({
     *   data: {
     *     // ... data to create a Bank
     *   }
     * })
     * 
     */
    create<T extends BankCreateArgs>(args: SelectSubset<T, BankCreateArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Banks.
     * @param {BankCreateManyArgs} args - Arguments to create many Banks.
     * @example
     * // Create many Banks
     * const bank = await prisma.bank.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BankCreateManyArgs>(args?: SelectSubset<T, BankCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Banks and returns the data saved in the database.
     * @param {BankCreateManyAndReturnArgs} args - Arguments to create many Banks.
     * @example
     * // Create many Banks
     * const bank = await prisma.bank.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Banks and only return the `id`
     * const bankWithIdOnly = await prisma.bank.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BankCreateManyAndReturnArgs>(args?: SelectSubset<T, BankCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Bank.
     * @param {BankDeleteArgs} args - Arguments to delete one Bank.
     * @example
     * // Delete one Bank
     * const Bank = await prisma.bank.delete({
     *   where: {
     *     // ... filter to delete one Bank
     *   }
     * })
     * 
     */
    delete<T extends BankDeleteArgs>(args: SelectSubset<T, BankDeleteArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Bank.
     * @param {BankUpdateArgs} args - Arguments to update one Bank.
     * @example
     * // Update one Bank
     * const bank = await prisma.bank.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BankUpdateArgs>(args: SelectSubset<T, BankUpdateArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Banks.
     * @param {BankDeleteManyArgs} args - Arguments to filter Banks to delete.
     * @example
     * // Delete a few Banks
     * const { count } = await prisma.bank.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BankDeleteManyArgs>(args?: SelectSubset<T, BankDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Banks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Banks
     * const bank = await prisma.bank.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BankUpdateManyArgs>(args: SelectSubset<T, BankUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Banks and returns the data updated in the database.
     * @param {BankUpdateManyAndReturnArgs} args - Arguments to update many Banks.
     * @example
     * // Update many Banks
     * const bank = await prisma.bank.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Banks and only return the `id`
     * const bankWithIdOnly = await prisma.bank.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BankUpdateManyAndReturnArgs>(args: SelectSubset<T, BankUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Bank.
     * @param {BankUpsertArgs} args - Arguments to update or create a Bank.
     * @example
     * // Update or create a Bank
     * const bank = await prisma.bank.upsert({
     *   create: {
     *     // ... data to create a Bank
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bank we want to update
     *   }
     * })
     */
    upsert<T extends BankUpsertArgs>(args: SelectSubset<T, BankUpsertArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Banks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankCountArgs} args - Arguments to filter Banks to count.
     * @example
     * // Count the number of Banks
     * const count = await prisma.bank.count({
     *   where: {
     *     // ... the filter for the Banks we want to count
     *   }
     * })
    **/
    count<T extends BankCountArgs>(
      args?: Subset<T, BankCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BankCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bank.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BankAggregateArgs>(args: Subset<T, BankAggregateArgs>): Prisma.PrismaPromise<GetBankAggregateType<T>>

    /**
     * Group by Bank.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BankGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BankGroupByArgs['orderBy'] }
        : { orderBy?: BankGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BankGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBankGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bank model
   */
  readonly fields: BankFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bank.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BankClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scrapingSessions<T extends Bank$scrapingSessionsArgs<ExtArgs> = {}>(args?: Subset<T, Bank$scrapingSessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Bank model
   */
  interface BankFieldRefs {
    readonly id: FieldRef<"Bank", 'String'>
    readonly code: FieldRef<"Bank", 'String'>
    readonly name: FieldRef<"Bank", 'String'>
    readonly logoUrl: FieldRef<"Bank", 'String'>
    readonly loginUrl: FieldRef<"Bank", 'String'>
    readonly baseUrl: FieldRef<"Bank", 'String'>
    readonly selectors: FieldRef<"Bank", 'Json'>
    readonly supportsBalance: FieldRef<"Bank", 'Boolean'>
    readonly supportsTransactions: FieldRef<"Bank", 'Boolean'>
    readonly supportsMutation: FieldRef<"Bank", 'Boolean'>
    readonly isActive: FieldRef<"Bank", 'Boolean'>
    readonly createdAt: FieldRef<"Bank", 'DateTime'>
    readonly updatedAt: FieldRef<"Bank", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Bank findUnique
   */
  export type BankFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * Filter, which Bank to fetch.
     */
    where: BankWhereUniqueInput
  }

  /**
   * Bank findUniqueOrThrow
   */
  export type BankFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * Filter, which Bank to fetch.
     */
    where: BankWhereUniqueInput
  }

  /**
   * Bank findFirst
   */
  export type BankFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * Filter, which Bank to fetch.
     */
    where?: BankWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Banks to fetch.
     */
    orderBy?: BankOrderByWithRelationInput | BankOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Banks.
     */
    cursor?: BankWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Banks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Banks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Banks.
     */
    distinct?: BankScalarFieldEnum | BankScalarFieldEnum[]
  }

  /**
   * Bank findFirstOrThrow
   */
  export type BankFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * Filter, which Bank to fetch.
     */
    where?: BankWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Banks to fetch.
     */
    orderBy?: BankOrderByWithRelationInput | BankOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Banks.
     */
    cursor?: BankWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Banks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Banks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Banks.
     */
    distinct?: BankScalarFieldEnum | BankScalarFieldEnum[]
  }

  /**
   * Bank findMany
   */
  export type BankFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * Filter, which Banks to fetch.
     */
    where?: BankWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Banks to fetch.
     */
    orderBy?: BankOrderByWithRelationInput | BankOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Banks.
     */
    cursor?: BankWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Banks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Banks.
     */
    skip?: number
    distinct?: BankScalarFieldEnum | BankScalarFieldEnum[]
  }

  /**
   * Bank create
   */
  export type BankCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * The data needed to create a Bank.
     */
    data: XOR<BankCreateInput, BankUncheckedCreateInput>
  }

  /**
   * Bank createMany
   */
  export type BankCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Banks.
     */
    data: BankCreateManyInput | BankCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bank createManyAndReturn
   */
  export type BankCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * The data used to create many Banks.
     */
    data: BankCreateManyInput | BankCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bank update
   */
  export type BankUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * The data needed to update a Bank.
     */
    data: XOR<BankUpdateInput, BankUncheckedUpdateInput>
    /**
     * Choose, which Bank to update.
     */
    where: BankWhereUniqueInput
  }

  /**
   * Bank updateMany
   */
  export type BankUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Banks.
     */
    data: XOR<BankUpdateManyMutationInput, BankUncheckedUpdateManyInput>
    /**
     * Filter which Banks to update
     */
    where?: BankWhereInput
    /**
     * Limit how many Banks to update.
     */
    limit?: number
  }

  /**
   * Bank updateManyAndReturn
   */
  export type BankUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * The data used to update Banks.
     */
    data: XOR<BankUpdateManyMutationInput, BankUncheckedUpdateManyInput>
    /**
     * Filter which Banks to update
     */
    where?: BankWhereInput
    /**
     * Limit how many Banks to update.
     */
    limit?: number
  }

  /**
   * Bank upsert
   */
  export type BankUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * The filter to search for the Bank to update in case it exists.
     */
    where: BankWhereUniqueInput
    /**
     * In case the Bank found by the `where` argument doesn't exist, create a new Bank with this data.
     */
    create: XOR<BankCreateInput, BankUncheckedCreateInput>
    /**
     * In case the Bank was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BankUpdateInput, BankUncheckedUpdateInput>
  }

  /**
   * Bank delete
   */
  export type BankDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    /**
     * Filter which Bank to delete.
     */
    where: BankWhereUniqueInput
  }

  /**
   * Bank deleteMany
   */
  export type BankDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Banks to delete
     */
    where?: BankWhereInput
    /**
     * Limit how many Banks to delete.
     */
    limit?: number
  }

  /**
   * Bank.scrapingSessions
   */
  export type Bank$scrapingSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    where?: ScrapingSessionWhereInput
    orderBy?: ScrapingSessionOrderByWithRelationInput | ScrapingSessionOrderByWithRelationInput[]
    cursor?: ScrapingSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScrapingSessionScalarFieldEnum | ScrapingSessionScalarFieldEnum[]
  }

  /**
   * Bank without action
   */
  export type BankDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
  }


  /**
   * Model ScrapingSession
   */

  export type AggregateScrapingSession = {
    _count: ScrapingSessionCountAggregateOutputType | null
    _min: ScrapingSessionMinAggregateOutputType | null
    _max: ScrapingSessionMaxAggregateOutputType | null
  }

  export type ScrapingSessionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    bankId: string | null
    status: $Enums.SessionStatus | null
    currentStep: string | null
    browserSessionId: string | null
    encryptedUsername: string | null
    encryptedPassword: string | null
    encryptedPin: string | null
    reportUrl: string | null
    errorMessage: string | null
    errorStep: string | null
    expiresAt: Date | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ScrapingSessionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    bankId: string | null
    status: $Enums.SessionStatus | null
    currentStep: string | null
    browserSessionId: string | null
    encryptedUsername: string | null
    encryptedPassword: string | null
    encryptedPin: string | null
    reportUrl: string | null
    errorMessage: string | null
    errorStep: string | null
    expiresAt: Date | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ScrapingSessionCountAggregateOutputType = {
    id: number
    userId: number
    bankId: number
    status: number
    currentStep: number
    browserSessionId: number
    cookies: number
    encryptedUsername: number
    encryptedPassword: number
    encryptedPin: number
    scrapingConfig: number
    scrapedData: number
    reportUrl: number
    mutationData: number
    mutationResult: number
    errorMessage: number
    errorStep: number
    expiresAt: number
    startedAt: number
    completedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ScrapingSessionMinAggregateInputType = {
    id?: true
    userId?: true
    bankId?: true
    status?: true
    currentStep?: true
    browserSessionId?: true
    encryptedUsername?: true
    encryptedPassword?: true
    encryptedPin?: true
    reportUrl?: true
    errorMessage?: true
    errorStep?: true
    expiresAt?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ScrapingSessionMaxAggregateInputType = {
    id?: true
    userId?: true
    bankId?: true
    status?: true
    currentStep?: true
    browserSessionId?: true
    encryptedUsername?: true
    encryptedPassword?: true
    encryptedPin?: true
    reportUrl?: true
    errorMessage?: true
    errorStep?: true
    expiresAt?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ScrapingSessionCountAggregateInputType = {
    id?: true
    userId?: true
    bankId?: true
    status?: true
    currentStep?: true
    browserSessionId?: true
    cookies?: true
    encryptedUsername?: true
    encryptedPassword?: true
    encryptedPin?: true
    scrapingConfig?: true
    scrapedData?: true
    reportUrl?: true
    mutationData?: true
    mutationResult?: true
    errorMessage?: true
    errorStep?: true
    expiresAt?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ScrapingSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScrapingSession to aggregate.
     */
    where?: ScrapingSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapingSessions to fetch.
     */
    orderBy?: ScrapingSessionOrderByWithRelationInput | ScrapingSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ScrapingSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapingSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapingSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ScrapingSessions
    **/
    _count?: true | ScrapingSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ScrapingSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ScrapingSessionMaxAggregateInputType
  }

  export type GetScrapingSessionAggregateType<T extends ScrapingSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateScrapingSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateScrapingSession[P]>
      : GetScalarType<T[P], AggregateScrapingSession[P]>
  }




  export type ScrapingSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapingSessionWhereInput
    orderBy?: ScrapingSessionOrderByWithAggregationInput | ScrapingSessionOrderByWithAggregationInput[]
    by: ScrapingSessionScalarFieldEnum[] | ScrapingSessionScalarFieldEnum
    having?: ScrapingSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ScrapingSessionCountAggregateInputType | true
    _min?: ScrapingSessionMinAggregateInputType
    _max?: ScrapingSessionMaxAggregateInputType
  }

  export type ScrapingSessionGroupByOutputType = {
    id: string
    userId: string
    bankId: string | null
    status: $Enums.SessionStatus
    currentStep: string | null
    browserSessionId: string | null
    cookies: JsonValue | null
    encryptedUsername: string | null
    encryptedPassword: string | null
    encryptedPin: string | null
    scrapingConfig: JsonValue | null
    scrapedData: JsonValue | null
    reportUrl: string | null
    mutationData: JsonValue | null
    mutationResult: JsonValue | null
    errorMessage: string | null
    errorStep: string | null
    expiresAt: Date
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ScrapingSessionCountAggregateOutputType | null
    _min: ScrapingSessionMinAggregateOutputType | null
    _max: ScrapingSessionMaxAggregateOutputType | null
  }

  type GetScrapingSessionGroupByPayload<T extends ScrapingSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ScrapingSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ScrapingSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ScrapingSessionGroupByOutputType[P]>
            : GetScalarType<T[P], ScrapingSessionGroupByOutputType[P]>
        }
      >
    >


  export type ScrapingSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    bankId?: boolean
    status?: boolean
    currentStep?: boolean
    browserSessionId?: boolean
    cookies?: boolean
    encryptedUsername?: boolean
    encryptedPassword?: boolean
    encryptedPin?: boolean
    scrapingConfig?: boolean
    scrapedData?: boolean
    reportUrl?: boolean
    mutationData?: boolean
    mutationResult?: boolean
    errorMessage?: boolean
    errorStep?: boolean
    expiresAt?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    bank?: boolean | ScrapingSession$bankArgs<ExtArgs>
    steps?: boolean | ScrapingSession$stepsArgs<ExtArgs>
    transactions?: boolean | ScrapingSession$transactionsArgs<ExtArgs>
    balances?: boolean | ScrapingSession$balancesArgs<ExtArgs>
    mutations?: boolean | ScrapingSession$mutationsArgs<ExtArgs>
    _count?: boolean | ScrapingSessionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapingSession"]>

  export type ScrapingSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    bankId?: boolean
    status?: boolean
    currentStep?: boolean
    browserSessionId?: boolean
    cookies?: boolean
    encryptedUsername?: boolean
    encryptedPassword?: boolean
    encryptedPin?: boolean
    scrapingConfig?: boolean
    scrapedData?: boolean
    reportUrl?: boolean
    mutationData?: boolean
    mutationResult?: boolean
    errorMessage?: boolean
    errorStep?: boolean
    expiresAt?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    bank?: boolean | ScrapingSession$bankArgs<ExtArgs>
  }, ExtArgs["result"]["scrapingSession"]>

  export type ScrapingSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    bankId?: boolean
    status?: boolean
    currentStep?: boolean
    browserSessionId?: boolean
    cookies?: boolean
    encryptedUsername?: boolean
    encryptedPassword?: boolean
    encryptedPin?: boolean
    scrapingConfig?: boolean
    scrapedData?: boolean
    reportUrl?: boolean
    mutationData?: boolean
    mutationResult?: boolean
    errorMessage?: boolean
    errorStep?: boolean
    expiresAt?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    bank?: boolean | ScrapingSession$bankArgs<ExtArgs>
  }, ExtArgs["result"]["scrapingSession"]>

  export type ScrapingSessionSelectScalar = {
    id?: boolean
    userId?: boolean
    bankId?: boolean
    status?: boolean
    currentStep?: boolean
    browserSessionId?: boolean
    cookies?: boolean
    encryptedUsername?: boolean
    encryptedPassword?: boolean
    encryptedPin?: boolean
    scrapingConfig?: boolean
    scrapedData?: boolean
    reportUrl?: boolean
    mutationData?: boolean
    mutationResult?: boolean
    errorMessage?: boolean
    errorStep?: boolean
    expiresAt?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ScrapingSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "bankId" | "status" | "currentStep" | "browserSessionId" | "cookies" | "encryptedUsername" | "encryptedPassword" | "encryptedPin" | "scrapingConfig" | "scrapedData" | "reportUrl" | "mutationData" | "mutationResult" | "errorMessage" | "errorStep" | "expiresAt" | "startedAt" | "completedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["scrapingSession"]>
  export type ScrapingSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    bank?: boolean | ScrapingSession$bankArgs<ExtArgs>
    steps?: boolean | ScrapingSession$stepsArgs<ExtArgs>
    transactions?: boolean | ScrapingSession$transactionsArgs<ExtArgs>
    balances?: boolean | ScrapingSession$balancesArgs<ExtArgs>
    mutations?: boolean | ScrapingSession$mutationsArgs<ExtArgs>
    _count?: boolean | ScrapingSessionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ScrapingSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    bank?: boolean | ScrapingSession$bankArgs<ExtArgs>
  }
  export type ScrapingSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    bank?: boolean | ScrapingSession$bankArgs<ExtArgs>
  }

  export type $ScrapingSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ScrapingSession"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      bank: Prisma.$BankPayload<ExtArgs> | null
      steps: Prisma.$SessionStepPayload<ExtArgs>[]
      transactions: Prisma.$ScrapedTransactionPayload<ExtArgs>[]
      balances: Prisma.$ScrapedBalancePayload<ExtArgs>[]
      mutations: Prisma.$BankMutationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      bankId: string | null
      status: $Enums.SessionStatus
      currentStep: string | null
      browserSessionId: string | null
      cookies: Prisma.JsonValue | null
      encryptedUsername: string | null
      encryptedPassword: string | null
      encryptedPin: string | null
      scrapingConfig: Prisma.JsonValue | null
      scrapedData: Prisma.JsonValue | null
      reportUrl: string | null
      mutationData: Prisma.JsonValue | null
      mutationResult: Prisma.JsonValue | null
      errorMessage: string | null
      errorStep: string | null
      expiresAt: Date
      startedAt: Date | null
      completedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["scrapingSession"]>
    composites: {}
  }

  type ScrapingSessionGetPayload<S extends boolean | null | undefined | ScrapingSessionDefaultArgs> = $Result.GetResult<Prisma.$ScrapingSessionPayload, S>

  type ScrapingSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ScrapingSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ScrapingSessionCountAggregateInputType | true
    }

  export interface ScrapingSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ScrapingSession'], meta: { name: 'ScrapingSession' } }
    /**
     * Find zero or one ScrapingSession that matches the filter.
     * @param {ScrapingSessionFindUniqueArgs} args - Arguments to find a ScrapingSession
     * @example
     * // Get one ScrapingSession
     * const scrapingSession = await prisma.scrapingSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ScrapingSessionFindUniqueArgs>(args: SelectSubset<T, ScrapingSessionFindUniqueArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ScrapingSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ScrapingSessionFindUniqueOrThrowArgs} args - Arguments to find a ScrapingSession
     * @example
     * // Get one ScrapingSession
     * const scrapingSession = await prisma.scrapingSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ScrapingSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, ScrapingSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ScrapingSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionFindFirstArgs} args - Arguments to find a ScrapingSession
     * @example
     * // Get one ScrapingSession
     * const scrapingSession = await prisma.scrapingSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ScrapingSessionFindFirstArgs>(args?: SelectSubset<T, ScrapingSessionFindFirstArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ScrapingSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionFindFirstOrThrowArgs} args - Arguments to find a ScrapingSession
     * @example
     * // Get one ScrapingSession
     * const scrapingSession = await prisma.scrapingSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ScrapingSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, ScrapingSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ScrapingSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ScrapingSessions
     * const scrapingSessions = await prisma.scrapingSession.findMany()
     * 
     * // Get first 10 ScrapingSessions
     * const scrapingSessions = await prisma.scrapingSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const scrapingSessionWithIdOnly = await prisma.scrapingSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ScrapingSessionFindManyArgs>(args?: SelectSubset<T, ScrapingSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ScrapingSession.
     * @param {ScrapingSessionCreateArgs} args - Arguments to create a ScrapingSession.
     * @example
     * // Create one ScrapingSession
     * const ScrapingSession = await prisma.scrapingSession.create({
     *   data: {
     *     // ... data to create a ScrapingSession
     *   }
     * })
     * 
     */
    create<T extends ScrapingSessionCreateArgs>(args: SelectSubset<T, ScrapingSessionCreateArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ScrapingSessions.
     * @param {ScrapingSessionCreateManyArgs} args - Arguments to create many ScrapingSessions.
     * @example
     * // Create many ScrapingSessions
     * const scrapingSession = await prisma.scrapingSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ScrapingSessionCreateManyArgs>(args?: SelectSubset<T, ScrapingSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ScrapingSessions and returns the data saved in the database.
     * @param {ScrapingSessionCreateManyAndReturnArgs} args - Arguments to create many ScrapingSessions.
     * @example
     * // Create many ScrapingSessions
     * const scrapingSession = await prisma.scrapingSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ScrapingSessions and only return the `id`
     * const scrapingSessionWithIdOnly = await prisma.scrapingSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ScrapingSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, ScrapingSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ScrapingSession.
     * @param {ScrapingSessionDeleteArgs} args - Arguments to delete one ScrapingSession.
     * @example
     * // Delete one ScrapingSession
     * const ScrapingSession = await prisma.scrapingSession.delete({
     *   where: {
     *     // ... filter to delete one ScrapingSession
     *   }
     * })
     * 
     */
    delete<T extends ScrapingSessionDeleteArgs>(args: SelectSubset<T, ScrapingSessionDeleteArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ScrapingSession.
     * @param {ScrapingSessionUpdateArgs} args - Arguments to update one ScrapingSession.
     * @example
     * // Update one ScrapingSession
     * const scrapingSession = await prisma.scrapingSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ScrapingSessionUpdateArgs>(args: SelectSubset<T, ScrapingSessionUpdateArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ScrapingSessions.
     * @param {ScrapingSessionDeleteManyArgs} args - Arguments to filter ScrapingSessions to delete.
     * @example
     * // Delete a few ScrapingSessions
     * const { count } = await prisma.scrapingSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ScrapingSessionDeleteManyArgs>(args?: SelectSubset<T, ScrapingSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScrapingSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ScrapingSessions
     * const scrapingSession = await prisma.scrapingSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ScrapingSessionUpdateManyArgs>(args: SelectSubset<T, ScrapingSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScrapingSessions and returns the data updated in the database.
     * @param {ScrapingSessionUpdateManyAndReturnArgs} args - Arguments to update many ScrapingSessions.
     * @example
     * // Update many ScrapingSessions
     * const scrapingSession = await prisma.scrapingSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ScrapingSessions and only return the `id`
     * const scrapingSessionWithIdOnly = await prisma.scrapingSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ScrapingSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, ScrapingSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ScrapingSession.
     * @param {ScrapingSessionUpsertArgs} args - Arguments to update or create a ScrapingSession.
     * @example
     * // Update or create a ScrapingSession
     * const scrapingSession = await prisma.scrapingSession.upsert({
     *   create: {
     *     // ... data to create a ScrapingSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ScrapingSession we want to update
     *   }
     * })
     */
    upsert<T extends ScrapingSessionUpsertArgs>(args: SelectSubset<T, ScrapingSessionUpsertArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ScrapingSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionCountArgs} args - Arguments to filter ScrapingSessions to count.
     * @example
     * // Count the number of ScrapingSessions
     * const count = await prisma.scrapingSession.count({
     *   where: {
     *     // ... the filter for the ScrapingSessions we want to count
     *   }
     * })
    **/
    count<T extends ScrapingSessionCountArgs>(
      args?: Subset<T, ScrapingSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ScrapingSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ScrapingSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ScrapingSessionAggregateArgs>(args: Subset<T, ScrapingSessionAggregateArgs>): Prisma.PrismaPromise<GetScrapingSessionAggregateType<T>>

    /**
     * Group by ScrapingSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapingSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ScrapingSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ScrapingSessionGroupByArgs['orderBy'] }
        : { orderBy?: ScrapingSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ScrapingSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScrapingSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ScrapingSession model
   */
  readonly fields: ScrapingSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ScrapingSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ScrapingSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bank<T extends ScrapingSession$bankArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSession$bankArgs<ExtArgs>>): Prisma__BankClient<$Result.GetResult<Prisma.$BankPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    steps<T extends ScrapingSession$stepsArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSession$stepsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    transactions<T extends ScrapingSession$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSession$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    balances<T extends ScrapingSession$balancesArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSession$balancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    mutations<T extends ScrapingSession$mutationsArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSession$mutationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ScrapingSession model
   */
  interface ScrapingSessionFieldRefs {
    readonly id: FieldRef<"ScrapingSession", 'String'>
    readonly userId: FieldRef<"ScrapingSession", 'String'>
    readonly bankId: FieldRef<"ScrapingSession", 'String'>
    readonly status: FieldRef<"ScrapingSession", 'SessionStatus'>
    readonly currentStep: FieldRef<"ScrapingSession", 'String'>
    readonly browserSessionId: FieldRef<"ScrapingSession", 'String'>
    readonly cookies: FieldRef<"ScrapingSession", 'Json'>
    readonly encryptedUsername: FieldRef<"ScrapingSession", 'String'>
    readonly encryptedPassword: FieldRef<"ScrapingSession", 'String'>
    readonly encryptedPin: FieldRef<"ScrapingSession", 'String'>
    readonly scrapingConfig: FieldRef<"ScrapingSession", 'Json'>
    readonly scrapedData: FieldRef<"ScrapingSession", 'Json'>
    readonly reportUrl: FieldRef<"ScrapingSession", 'String'>
    readonly mutationData: FieldRef<"ScrapingSession", 'Json'>
    readonly mutationResult: FieldRef<"ScrapingSession", 'Json'>
    readonly errorMessage: FieldRef<"ScrapingSession", 'String'>
    readonly errorStep: FieldRef<"ScrapingSession", 'String'>
    readonly expiresAt: FieldRef<"ScrapingSession", 'DateTime'>
    readonly startedAt: FieldRef<"ScrapingSession", 'DateTime'>
    readonly completedAt: FieldRef<"ScrapingSession", 'DateTime'>
    readonly createdAt: FieldRef<"ScrapingSession", 'DateTime'>
    readonly updatedAt: FieldRef<"ScrapingSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ScrapingSession findUnique
   */
  export type ScrapingSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapingSession to fetch.
     */
    where: ScrapingSessionWhereUniqueInput
  }

  /**
   * ScrapingSession findUniqueOrThrow
   */
  export type ScrapingSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapingSession to fetch.
     */
    where: ScrapingSessionWhereUniqueInput
  }

  /**
   * ScrapingSession findFirst
   */
  export type ScrapingSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapingSession to fetch.
     */
    where?: ScrapingSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapingSessions to fetch.
     */
    orderBy?: ScrapingSessionOrderByWithRelationInput | ScrapingSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScrapingSessions.
     */
    cursor?: ScrapingSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapingSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapingSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScrapingSessions.
     */
    distinct?: ScrapingSessionScalarFieldEnum | ScrapingSessionScalarFieldEnum[]
  }

  /**
   * ScrapingSession findFirstOrThrow
   */
  export type ScrapingSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapingSession to fetch.
     */
    where?: ScrapingSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapingSessions to fetch.
     */
    orderBy?: ScrapingSessionOrderByWithRelationInput | ScrapingSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScrapingSessions.
     */
    cursor?: ScrapingSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapingSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapingSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScrapingSessions.
     */
    distinct?: ScrapingSessionScalarFieldEnum | ScrapingSessionScalarFieldEnum[]
  }

  /**
   * ScrapingSession findMany
   */
  export type ScrapingSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapingSessions to fetch.
     */
    where?: ScrapingSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapingSessions to fetch.
     */
    orderBy?: ScrapingSessionOrderByWithRelationInput | ScrapingSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ScrapingSessions.
     */
    cursor?: ScrapingSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapingSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapingSessions.
     */
    skip?: number
    distinct?: ScrapingSessionScalarFieldEnum | ScrapingSessionScalarFieldEnum[]
  }

  /**
   * ScrapingSession create
   */
  export type ScrapingSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a ScrapingSession.
     */
    data: XOR<ScrapingSessionCreateInput, ScrapingSessionUncheckedCreateInput>
  }

  /**
   * ScrapingSession createMany
   */
  export type ScrapingSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ScrapingSessions.
     */
    data: ScrapingSessionCreateManyInput | ScrapingSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ScrapingSession createManyAndReturn
   */
  export type ScrapingSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * The data used to create many ScrapingSessions.
     */
    data: ScrapingSessionCreateManyInput | ScrapingSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScrapingSession update
   */
  export type ScrapingSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a ScrapingSession.
     */
    data: XOR<ScrapingSessionUpdateInput, ScrapingSessionUncheckedUpdateInput>
    /**
     * Choose, which ScrapingSession to update.
     */
    where: ScrapingSessionWhereUniqueInput
  }

  /**
   * ScrapingSession updateMany
   */
  export type ScrapingSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ScrapingSessions.
     */
    data: XOR<ScrapingSessionUpdateManyMutationInput, ScrapingSessionUncheckedUpdateManyInput>
    /**
     * Filter which ScrapingSessions to update
     */
    where?: ScrapingSessionWhereInput
    /**
     * Limit how many ScrapingSessions to update.
     */
    limit?: number
  }

  /**
   * ScrapingSession updateManyAndReturn
   */
  export type ScrapingSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * The data used to update ScrapingSessions.
     */
    data: XOR<ScrapingSessionUpdateManyMutationInput, ScrapingSessionUncheckedUpdateManyInput>
    /**
     * Filter which ScrapingSessions to update
     */
    where?: ScrapingSessionWhereInput
    /**
     * Limit how many ScrapingSessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScrapingSession upsert
   */
  export type ScrapingSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the ScrapingSession to update in case it exists.
     */
    where: ScrapingSessionWhereUniqueInput
    /**
     * In case the ScrapingSession found by the `where` argument doesn't exist, create a new ScrapingSession with this data.
     */
    create: XOR<ScrapingSessionCreateInput, ScrapingSessionUncheckedCreateInput>
    /**
     * In case the ScrapingSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ScrapingSessionUpdateInput, ScrapingSessionUncheckedUpdateInput>
  }

  /**
   * ScrapingSession delete
   */
  export type ScrapingSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
    /**
     * Filter which ScrapingSession to delete.
     */
    where: ScrapingSessionWhereUniqueInput
  }

  /**
   * ScrapingSession deleteMany
   */
  export type ScrapingSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScrapingSessions to delete
     */
    where?: ScrapingSessionWhereInput
    /**
     * Limit how many ScrapingSessions to delete.
     */
    limit?: number
  }

  /**
   * ScrapingSession.bank
   */
  export type ScrapingSession$bankArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bank
     */
    select?: BankSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bank
     */
    omit?: BankOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankInclude<ExtArgs> | null
    where?: BankWhereInput
  }

  /**
   * ScrapingSession.steps
   */
  export type ScrapingSession$stepsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    where?: SessionStepWhereInput
    orderBy?: SessionStepOrderByWithRelationInput | SessionStepOrderByWithRelationInput[]
    cursor?: SessionStepWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SessionStepScalarFieldEnum | SessionStepScalarFieldEnum[]
  }

  /**
   * ScrapingSession.transactions
   */
  export type ScrapingSession$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    where?: ScrapedTransactionWhereInput
    orderBy?: ScrapedTransactionOrderByWithRelationInput | ScrapedTransactionOrderByWithRelationInput[]
    cursor?: ScrapedTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScrapedTransactionScalarFieldEnum | ScrapedTransactionScalarFieldEnum[]
  }

  /**
   * ScrapingSession.balances
   */
  export type ScrapingSession$balancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    where?: ScrapedBalanceWhereInput
    orderBy?: ScrapedBalanceOrderByWithRelationInput | ScrapedBalanceOrderByWithRelationInput[]
    cursor?: ScrapedBalanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScrapedBalanceScalarFieldEnum | ScrapedBalanceScalarFieldEnum[]
  }

  /**
   * ScrapingSession.mutations
   */
  export type ScrapingSession$mutationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    where?: BankMutationWhereInput
    orderBy?: BankMutationOrderByWithRelationInput | BankMutationOrderByWithRelationInput[]
    cursor?: BankMutationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BankMutationScalarFieldEnum | BankMutationScalarFieldEnum[]
  }

  /**
   * ScrapingSession without action
   */
  export type ScrapingSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapingSession
     */
    select?: ScrapingSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapingSession
     */
    omit?: ScrapingSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapingSessionInclude<ExtArgs> | null
  }


  /**
   * Model SessionStep
   */

  export type AggregateSessionStep = {
    _count: SessionStepCountAggregateOutputType | null
    _avg: SessionStepAvgAggregateOutputType | null
    _sum: SessionStepSumAggregateOutputType | null
    _min: SessionStepMinAggregateOutputType | null
    _max: SessionStepMaxAggregateOutputType | null
  }

  export type SessionStepAvgAggregateOutputType = {
    stepOrder: number | null
  }

  export type SessionStepSumAggregateOutputType = {
    stepOrder: number | null
  }

  export type SessionStepMinAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    stepName: string | null
    stepOrder: number | null
    status: $Enums.StepStatus | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type SessionStepMaxAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    stepName: string | null
    stepOrder: number | null
    status: $Enums.StepStatus | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type SessionStepCountAggregateOutputType = {
    id: number
    scrapingSessionId: number
    stepName: number
    stepOrder: number
    status: number
    inputData: number
    outputData: number
    errorMessage: number
    startedAt: number
    completedAt: number
    createdAt: number
    _all: number
  }


  export type SessionStepAvgAggregateInputType = {
    stepOrder?: true
  }

  export type SessionStepSumAggregateInputType = {
    stepOrder?: true
  }

  export type SessionStepMinAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    stepName?: true
    stepOrder?: true
    status?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
  }

  export type SessionStepMaxAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    stepName?: true
    stepOrder?: true
    status?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
  }

  export type SessionStepCountAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    stepName?: true
    stepOrder?: true
    status?: true
    inputData?: true
    outputData?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    createdAt?: true
    _all?: true
  }

  export type SessionStepAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SessionStep to aggregate.
     */
    where?: SessionStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionSteps to fetch.
     */
    orderBy?: SessionStepOrderByWithRelationInput | SessionStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SessionSteps
    **/
    _count?: true | SessionStepCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SessionStepAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SessionStepSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionStepMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionStepMaxAggregateInputType
  }

  export type GetSessionStepAggregateType<T extends SessionStepAggregateArgs> = {
        [P in keyof T & keyof AggregateSessionStep]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSessionStep[P]>
      : GetScalarType<T[P], AggregateSessionStep[P]>
  }




  export type SessionStepGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionStepWhereInput
    orderBy?: SessionStepOrderByWithAggregationInput | SessionStepOrderByWithAggregationInput[]
    by: SessionStepScalarFieldEnum[] | SessionStepScalarFieldEnum
    having?: SessionStepScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionStepCountAggregateInputType | true
    _avg?: SessionStepAvgAggregateInputType
    _sum?: SessionStepSumAggregateInputType
    _min?: SessionStepMinAggregateInputType
    _max?: SessionStepMaxAggregateInputType
  }

  export type SessionStepGroupByOutputType = {
    id: string
    scrapingSessionId: string
    stepName: string
    stepOrder: number
    status: $Enums.StepStatus
    inputData: JsonValue | null
    outputData: JsonValue | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    createdAt: Date
    _count: SessionStepCountAggregateOutputType | null
    _avg: SessionStepAvgAggregateOutputType | null
    _sum: SessionStepSumAggregateOutputType | null
    _min: SessionStepMinAggregateOutputType | null
    _max: SessionStepMaxAggregateOutputType | null
  }

  type GetSessionStepGroupByPayload<T extends SessionStepGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionStepGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionStepGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionStepGroupByOutputType[P]>
            : GetScalarType<T[P], SessionStepGroupByOutputType[P]>
        }
      >
    >


  export type SessionStepSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    stepName?: boolean
    stepOrder?: boolean
    status?: boolean
    inputData?: boolean
    outputData?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sessionStep"]>

  export type SessionStepSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    stepName?: boolean
    stepOrder?: boolean
    status?: boolean
    inputData?: boolean
    outputData?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sessionStep"]>

  export type SessionStepSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    stepName?: boolean
    stepOrder?: boolean
    status?: boolean
    inputData?: boolean
    outputData?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sessionStep"]>

  export type SessionStepSelectScalar = {
    id?: boolean
    scrapingSessionId?: boolean
    stepName?: boolean
    stepOrder?: boolean
    status?: boolean
    inputData?: boolean
    outputData?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }

  export type SessionStepOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "scrapingSessionId" | "stepName" | "stepOrder" | "status" | "inputData" | "outputData" | "errorMessage" | "startedAt" | "completedAt" | "createdAt", ExtArgs["result"]["sessionStep"]>
  export type SessionStepInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type SessionStepIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type SessionStepIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }

  export type $SessionStepPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SessionStep"
    objects: {
      scrapingSession: Prisma.$ScrapingSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scrapingSessionId: string
      stepName: string
      stepOrder: number
      status: $Enums.StepStatus
      inputData: Prisma.JsonValue | null
      outputData: Prisma.JsonValue | null
      errorMessage: string | null
      startedAt: Date | null
      completedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["sessionStep"]>
    composites: {}
  }

  type SessionStepGetPayload<S extends boolean | null | undefined | SessionStepDefaultArgs> = $Result.GetResult<Prisma.$SessionStepPayload, S>

  type SessionStepCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionStepFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionStepCountAggregateInputType | true
    }

  export interface SessionStepDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SessionStep'], meta: { name: 'SessionStep' } }
    /**
     * Find zero or one SessionStep that matches the filter.
     * @param {SessionStepFindUniqueArgs} args - Arguments to find a SessionStep
     * @example
     * // Get one SessionStep
     * const sessionStep = await prisma.sessionStep.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionStepFindUniqueArgs>(args: SelectSubset<T, SessionStepFindUniqueArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SessionStep that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionStepFindUniqueOrThrowArgs} args - Arguments to find a SessionStep
     * @example
     * // Get one SessionStep
     * const sessionStep = await prisma.sessionStep.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionStepFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionStepFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SessionStep that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepFindFirstArgs} args - Arguments to find a SessionStep
     * @example
     * // Get one SessionStep
     * const sessionStep = await prisma.sessionStep.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionStepFindFirstArgs>(args?: SelectSubset<T, SessionStepFindFirstArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SessionStep that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepFindFirstOrThrowArgs} args - Arguments to find a SessionStep
     * @example
     * // Get one SessionStep
     * const sessionStep = await prisma.sessionStep.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionStepFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionStepFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SessionSteps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SessionSteps
     * const sessionSteps = await prisma.sessionStep.findMany()
     * 
     * // Get first 10 SessionSteps
     * const sessionSteps = await prisma.sessionStep.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionStepWithIdOnly = await prisma.sessionStep.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionStepFindManyArgs>(args?: SelectSubset<T, SessionStepFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SessionStep.
     * @param {SessionStepCreateArgs} args - Arguments to create a SessionStep.
     * @example
     * // Create one SessionStep
     * const SessionStep = await prisma.sessionStep.create({
     *   data: {
     *     // ... data to create a SessionStep
     *   }
     * })
     * 
     */
    create<T extends SessionStepCreateArgs>(args: SelectSubset<T, SessionStepCreateArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SessionSteps.
     * @param {SessionStepCreateManyArgs} args - Arguments to create many SessionSteps.
     * @example
     * // Create many SessionSteps
     * const sessionStep = await prisma.sessionStep.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionStepCreateManyArgs>(args?: SelectSubset<T, SessionStepCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SessionSteps and returns the data saved in the database.
     * @param {SessionStepCreateManyAndReturnArgs} args - Arguments to create many SessionSteps.
     * @example
     * // Create many SessionSteps
     * const sessionStep = await prisma.sessionStep.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SessionSteps and only return the `id`
     * const sessionStepWithIdOnly = await prisma.sessionStep.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionStepCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionStepCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SessionStep.
     * @param {SessionStepDeleteArgs} args - Arguments to delete one SessionStep.
     * @example
     * // Delete one SessionStep
     * const SessionStep = await prisma.sessionStep.delete({
     *   where: {
     *     // ... filter to delete one SessionStep
     *   }
     * })
     * 
     */
    delete<T extends SessionStepDeleteArgs>(args: SelectSubset<T, SessionStepDeleteArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SessionStep.
     * @param {SessionStepUpdateArgs} args - Arguments to update one SessionStep.
     * @example
     * // Update one SessionStep
     * const sessionStep = await prisma.sessionStep.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionStepUpdateArgs>(args: SelectSubset<T, SessionStepUpdateArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SessionSteps.
     * @param {SessionStepDeleteManyArgs} args - Arguments to filter SessionSteps to delete.
     * @example
     * // Delete a few SessionSteps
     * const { count } = await prisma.sessionStep.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionStepDeleteManyArgs>(args?: SelectSubset<T, SessionStepDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SessionSteps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SessionSteps
     * const sessionStep = await prisma.sessionStep.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionStepUpdateManyArgs>(args: SelectSubset<T, SessionStepUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SessionSteps and returns the data updated in the database.
     * @param {SessionStepUpdateManyAndReturnArgs} args - Arguments to update many SessionSteps.
     * @example
     * // Update many SessionSteps
     * const sessionStep = await prisma.sessionStep.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SessionSteps and only return the `id`
     * const sessionStepWithIdOnly = await prisma.sessionStep.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionStepUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionStepUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SessionStep.
     * @param {SessionStepUpsertArgs} args - Arguments to update or create a SessionStep.
     * @example
     * // Update or create a SessionStep
     * const sessionStep = await prisma.sessionStep.upsert({
     *   create: {
     *     // ... data to create a SessionStep
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SessionStep we want to update
     *   }
     * })
     */
    upsert<T extends SessionStepUpsertArgs>(args: SelectSubset<T, SessionStepUpsertArgs<ExtArgs>>): Prisma__SessionStepClient<$Result.GetResult<Prisma.$SessionStepPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SessionSteps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepCountArgs} args - Arguments to filter SessionSteps to count.
     * @example
     * // Count the number of SessionSteps
     * const count = await prisma.sessionStep.count({
     *   where: {
     *     // ... the filter for the SessionSteps we want to count
     *   }
     * })
    **/
    count<T extends SessionStepCountArgs>(
      args?: Subset<T, SessionStepCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionStepCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SessionStep.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionStepAggregateArgs>(args: Subset<T, SessionStepAggregateArgs>): Prisma.PrismaPromise<GetSessionStepAggregateType<T>>

    /**
     * Group by SessionStep.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionStepGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionStepGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionStepGroupByArgs['orderBy'] }
        : { orderBy?: SessionStepGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionStepGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionStepGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SessionStep model
   */
  readonly fields: SessionStepFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SessionStep.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionStepClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scrapingSession<T extends ScrapingSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSessionDefaultArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SessionStep model
   */
  interface SessionStepFieldRefs {
    readonly id: FieldRef<"SessionStep", 'String'>
    readonly scrapingSessionId: FieldRef<"SessionStep", 'String'>
    readonly stepName: FieldRef<"SessionStep", 'String'>
    readonly stepOrder: FieldRef<"SessionStep", 'Int'>
    readonly status: FieldRef<"SessionStep", 'StepStatus'>
    readonly inputData: FieldRef<"SessionStep", 'Json'>
    readonly outputData: FieldRef<"SessionStep", 'Json'>
    readonly errorMessage: FieldRef<"SessionStep", 'String'>
    readonly startedAt: FieldRef<"SessionStep", 'DateTime'>
    readonly completedAt: FieldRef<"SessionStep", 'DateTime'>
    readonly createdAt: FieldRef<"SessionStep", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SessionStep findUnique
   */
  export type SessionStepFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * Filter, which SessionStep to fetch.
     */
    where: SessionStepWhereUniqueInput
  }

  /**
   * SessionStep findUniqueOrThrow
   */
  export type SessionStepFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * Filter, which SessionStep to fetch.
     */
    where: SessionStepWhereUniqueInput
  }

  /**
   * SessionStep findFirst
   */
  export type SessionStepFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * Filter, which SessionStep to fetch.
     */
    where?: SessionStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionSteps to fetch.
     */
    orderBy?: SessionStepOrderByWithRelationInput | SessionStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SessionSteps.
     */
    cursor?: SessionStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionSteps.
     */
    distinct?: SessionStepScalarFieldEnum | SessionStepScalarFieldEnum[]
  }

  /**
   * SessionStep findFirstOrThrow
   */
  export type SessionStepFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * Filter, which SessionStep to fetch.
     */
    where?: SessionStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionSteps to fetch.
     */
    orderBy?: SessionStepOrderByWithRelationInput | SessionStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SessionSteps.
     */
    cursor?: SessionStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionSteps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionSteps.
     */
    distinct?: SessionStepScalarFieldEnum | SessionStepScalarFieldEnum[]
  }

  /**
   * SessionStep findMany
   */
  export type SessionStepFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * Filter, which SessionSteps to fetch.
     */
    where?: SessionStepWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionSteps to fetch.
     */
    orderBy?: SessionStepOrderByWithRelationInput | SessionStepOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SessionSteps.
     */
    cursor?: SessionStepWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionSteps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionSteps.
     */
    skip?: number
    distinct?: SessionStepScalarFieldEnum | SessionStepScalarFieldEnum[]
  }

  /**
   * SessionStep create
   */
  export type SessionStepCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * The data needed to create a SessionStep.
     */
    data: XOR<SessionStepCreateInput, SessionStepUncheckedCreateInput>
  }

  /**
   * SessionStep createMany
   */
  export type SessionStepCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SessionSteps.
     */
    data: SessionStepCreateManyInput | SessionStepCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SessionStep createManyAndReturn
   */
  export type SessionStepCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * The data used to create many SessionSteps.
     */
    data: SessionStepCreateManyInput | SessionStepCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SessionStep update
   */
  export type SessionStepUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * The data needed to update a SessionStep.
     */
    data: XOR<SessionStepUpdateInput, SessionStepUncheckedUpdateInput>
    /**
     * Choose, which SessionStep to update.
     */
    where: SessionStepWhereUniqueInput
  }

  /**
   * SessionStep updateMany
   */
  export type SessionStepUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SessionSteps.
     */
    data: XOR<SessionStepUpdateManyMutationInput, SessionStepUncheckedUpdateManyInput>
    /**
     * Filter which SessionSteps to update
     */
    where?: SessionStepWhereInput
    /**
     * Limit how many SessionSteps to update.
     */
    limit?: number
  }

  /**
   * SessionStep updateManyAndReturn
   */
  export type SessionStepUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * The data used to update SessionSteps.
     */
    data: XOR<SessionStepUpdateManyMutationInput, SessionStepUncheckedUpdateManyInput>
    /**
     * Filter which SessionSteps to update
     */
    where?: SessionStepWhereInput
    /**
     * Limit how many SessionSteps to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SessionStep upsert
   */
  export type SessionStepUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * The filter to search for the SessionStep to update in case it exists.
     */
    where: SessionStepWhereUniqueInput
    /**
     * In case the SessionStep found by the `where` argument doesn't exist, create a new SessionStep with this data.
     */
    create: XOR<SessionStepCreateInput, SessionStepUncheckedCreateInput>
    /**
     * In case the SessionStep was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionStepUpdateInput, SessionStepUncheckedUpdateInput>
  }

  /**
   * SessionStep delete
   */
  export type SessionStepDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
    /**
     * Filter which SessionStep to delete.
     */
    where: SessionStepWhereUniqueInput
  }

  /**
   * SessionStep deleteMany
   */
  export type SessionStepDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SessionSteps to delete
     */
    where?: SessionStepWhereInput
    /**
     * Limit how many SessionSteps to delete.
     */
    limit?: number
  }

  /**
   * SessionStep without action
   */
  export type SessionStepDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionStep
     */
    select?: SessionStepSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionStep
     */
    omit?: SessionStepOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionStepInclude<ExtArgs> | null
  }


  /**
   * Model ScrapedTransaction
   */

  export type AggregateScrapedTransaction = {
    _count: ScrapedTransactionCountAggregateOutputType | null
    _avg: ScrapedTransactionAvgAggregateOutputType | null
    _sum: ScrapedTransactionSumAggregateOutputType | null
    _min: ScrapedTransactionMinAggregateOutputType | null
    _max: ScrapedTransactionMaxAggregateOutputType | null
  }

  export type ScrapedTransactionAvgAggregateOutputType = {
    amount: Decimal | null
    balance: Decimal | null
  }

  export type ScrapedTransactionSumAggregateOutputType = {
    amount: Decimal | null
    balance: Decimal | null
  }

  export type ScrapedTransactionMinAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    transactionDate: Date | null
    postingDate: Date | null
    description: string | null
    amount: Decimal | null
    type: string | null
    balance: Decimal | null
    referenceNumber: string | null
    createdAt: Date | null
  }

  export type ScrapedTransactionMaxAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    transactionDate: Date | null
    postingDate: Date | null
    description: string | null
    amount: Decimal | null
    type: string | null
    balance: Decimal | null
    referenceNumber: string | null
    createdAt: Date | null
  }

  export type ScrapedTransactionCountAggregateOutputType = {
    id: number
    scrapingSessionId: number
    transactionDate: number
    postingDate: number
    description: number
    amount: number
    type: number
    balance: number
    referenceNumber: number
    rawData: number
    createdAt: number
    _all: number
  }


  export type ScrapedTransactionAvgAggregateInputType = {
    amount?: true
    balance?: true
  }

  export type ScrapedTransactionSumAggregateInputType = {
    amount?: true
    balance?: true
  }

  export type ScrapedTransactionMinAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    transactionDate?: true
    postingDate?: true
    description?: true
    amount?: true
    type?: true
    balance?: true
    referenceNumber?: true
    createdAt?: true
  }

  export type ScrapedTransactionMaxAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    transactionDate?: true
    postingDate?: true
    description?: true
    amount?: true
    type?: true
    balance?: true
    referenceNumber?: true
    createdAt?: true
  }

  export type ScrapedTransactionCountAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    transactionDate?: true
    postingDate?: true
    description?: true
    amount?: true
    type?: true
    balance?: true
    referenceNumber?: true
    rawData?: true
    createdAt?: true
    _all?: true
  }

  export type ScrapedTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScrapedTransaction to aggregate.
     */
    where?: ScrapedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedTransactions to fetch.
     */
    orderBy?: ScrapedTransactionOrderByWithRelationInput | ScrapedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ScrapedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ScrapedTransactions
    **/
    _count?: true | ScrapedTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ScrapedTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ScrapedTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ScrapedTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ScrapedTransactionMaxAggregateInputType
  }

  export type GetScrapedTransactionAggregateType<T extends ScrapedTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateScrapedTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateScrapedTransaction[P]>
      : GetScalarType<T[P], AggregateScrapedTransaction[P]>
  }




  export type ScrapedTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapedTransactionWhereInput
    orderBy?: ScrapedTransactionOrderByWithAggregationInput | ScrapedTransactionOrderByWithAggregationInput[]
    by: ScrapedTransactionScalarFieldEnum[] | ScrapedTransactionScalarFieldEnum
    having?: ScrapedTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ScrapedTransactionCountAggregateInputType | true
    _avg?: ScrapedTransactionAvgAggregateInputType
    _sum?: ScrapedTransactionSumAggregateInputType
    _min?: ScrapedTransactionMinAggregateInputType
    _max?: ScrapedTransactionMaxAggregateInputType
  }

  export type ScrapedTransactionGroupByOutputType = {
    id: string
    scrapingSessionId: string
    transactionDate: Date
    postingDate: Date | null
    description: string
    amount: Decimal
    type: string
    balance: Decimal | null
    referenceNumber: string | null
    rawData: JsonValue | null
    createdAt: Date
    _count: ScrapedTransactionCountAggregateOutputType | null
    _avg: ScrapedTransactionAvgAggregateOutputType | null
    _sum: ScrapedTransactionSumAggregateOutputType | null
    _min: ScrapedTransactionMinAggregateOutputType | null
    _max: ScrapedTransactionMaxAggregateOutputType | null
  }

  type GetScrapedTransactionGroupByPayload<T extends ScrapedTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ScrapedTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ScrapedTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ScrapedTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], ScrapedTransactionGroupByOutputType[P]>
        }
      >
    >


  export type ScrapedTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    transactionDate?: boolean
    postingDate?: boolean
    description?: boolean
    amount?: boolean
    type?: boolean
    balance?: boolean
    referenceNumber?: boolean
    rawData?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapedTransaction"]>

  export type ScrapedTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    transactionDate?: boolean
    postingDate?: boolean
    description?: boolean
    amount?: boolean
    type?: boolean
    balance?: boolean
    referenceNumber?: boolean
    rawData?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapedTransaction"]>

  export type ScrapedTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    transactionDate?: boolean
    postingDate?: boolean
    description?: boolean
    amount?: boolean
    type?: boolean
    balance?: boolean
    referenceNumber?: boolean
    rawData?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapedTransaction"]>

  export type ScrapedTransactionSelectScalar = {
    id?: boolean
    scrapingSessionId?: boolean
    transactionDate?: boolean
    postingDate?: boolean
    description?: boolean
    amount?: boolean
    type?: boolean
    balance?: boolean
    referenceNumber?: boolean
    rawData?: boolean
    createdAt?: boolean
  }

  export type ScrapedTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "scrapingSessionId" | "transactionDate" | "postingDate" | "description" | "amount" | "type" | "balance" | "referenceNumber" | "rawData" | "createdAt", ExtArgs["result"]["scrapedTransaction"]>
  export type ScrapedTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type ScrapedTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type ScrapedTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }

  export type $ScrapedTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ScrapedTransaction"
    objects: {
      scrapingSession: Prisma.$ScrapingSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scrapingSessionId: string
      transactionDate: Date
      postingDate: Date | null
      description: string
      amount: Prisma.Decimal
      type: string
      balance: Prisma.Decimal | null
      referenceNumber: string | null
      rawData: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["scrapedTransaction"]>
    composites: {}
  }

  type ScrapedTransactionGetPayload<S extends boolean | null | undefined | ScrapedTransactionDefaultArgs> = $Result.GetResult<Prisma.$ScrapedTransactionPayload, S>

  type ScrapedTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ScrapedTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ScrapedTransactionCountAggregateInputType | true
    }

  export interface ScrapedTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ScrapedTransaction'], meta: { name: 'ScrapedTransaction' } }
    /**
     * Find zero or one ScrapedTransaction that matches the filter.
     * @param {ScrapedTransactionFindUniqueArgs} args - Arguments to find a ScrapedTransaction
     * @example
     * // Get one ScrapedTransaction
     * const scrapedTransaction = await prisma.scrapedTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ScrapedTransactionFindUniqueArgs>(args: SelectSubset<T, ScrapedTransactionFindUniqueArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ScrapedTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ScrapedTransactionFindUniqueOrThrowArgs} args - Arguments to find a ScrapedTransaction
     * @example
     * // Get one ScrapedTransaction
     * const scrapedTransaction = await prisma.scrapedTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ScrapedTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, ScrapedTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ScrapedTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionFindFirstArgs} args - Arguments to find a ScrapedTransaction
     * @example
     * // Get one ScrapedTransaction
     * const scrapedTransaction = await prisma.scrapedTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ScrapedTransactionFindFirstArgs>(args?: SelectSubset<T, ScrapedTransactionFindFirstArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ScrapedTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionFindFirstOrThrowArgs} args - Arguments to find a ScrapedTransaction
     * @example
     * // Get one ScrapedTransaction
     * const scrapedTransaction = await prisma.scrapedTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ScrapedTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, ScrapedTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ScrapedTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ScrapedTransactions
     * const scrapedTransactions = await prisma.scrapedTransaction.findMany()
     * 
     * // Get first 10 ScrapedTransactions
     * const scrapedTransactions = await prisma.scrapedTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const scrapedTransactionWithIdOnly = await prisma.scrapedTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ScrapedTransactionFindManyArgs>(args?: SelectSubset<T, ScrapedTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ScrapedTransaction.
     * @param {ScrapedTransactionCreateArgs} args - Arguments to create a ScrapedTransaction.
     * @example
     * // Create one ScrapedTransaction
     * const ScrapedTransaction = await prisma.scrapedTransaction.create({
     *   data: {
     *     // ... data to create a ScrapedTransaction
     *   }
     * })
     * 
     */
    create<T extends ScrapedTransactionCreateArgs>(args: SelectSubset<T, ScrapedTransactionCreateArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ScrapedTransactions.
     * @param {ScrapedTransactionCreateManyArgs} args - Arguments to create many ScrapedTransactions.
     * @example
     * // Create many ScrapedTransactions
     * const scrapedTransaction = await prisma.scrapedTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ScrapedTransactionCreateManyArgs>(args?: SelectSubset<T, ScrapedTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ScrapedTransactions and returns the data saved in the database.
     * @param {ScrapedTransactionCreateManyAndReturnArgs} args - Arguments to create many ScrapedTransactions.
     * @example
     * // Create many ScrapedTransactions
     * const scrapedTransaction = await prisma.scrapedTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ScrapedTransactions and only return the `id`
     * const scrapedTransactionWithIdOnly = await prisma.scrapedTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ScrapedTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, ScrapedTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ScrapedTransaction.
     * @param {ScrapedTransactionDeleteArgs} args - Arguments to delete one ScrapedTransaction.
     * @example
     * // Delete one ScrapedTransaction
     * const ScrapedTransaction = await prisma.scrapedTransaction.delete({
     *   where: {
     *     // ... filter to delete one ScrapedTransaction
     *   }
     * })
     * 
     */
    delete<T extends ScrapedTransactionDeleteArgs>(args: SelectSubset<T, ScrapedTransactionDeleteArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ScrapedTransaction.
     * @param {ScrapedTransactionUpdateArgs} args - Arguments to update one ScrapedTransaction.
     * @example
     * // Update one ScrapedTransaction
     * const scrapedTransaction = await prisma.scrapedTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ScrapedTransactionUpdateArgs>(args: SelectSubset<T, ScrapedTransactionUpdateArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ScrapedTransactions.
     * @param {ScrapedTransactionDeleteManyArgs} args - Arguments to filter ScrapedTransactions to delete.
     * @example
     * // Delete a few ScrapedTransactions
     * const { count } = await prisma.scrapedTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ScrapedTransactionDeleteManyArgs>(args?: SelectSubset<T, ScrapedTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScrapedTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ScrapedTransactions
     * const scrapedTransaction = await prisma.scrapedTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ScrapedTransactionUpdateManyArgs>(args: SelectSubset<T, ScrapedTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScrapedTransactions and returns the data updated in the database.
     * @param {ScrapedTransactionUpdateManyAndReturnArgs} args - Arguments to update many ScrapedTransactions.
     * @example
     * // Update many ScrapedTransactions
     * const scrapedTransaction = await prisma.scrapedTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ScrapedTransactions and only return the `id`
     * const scrapedTransactionWithIdOnly = await prisma.scrapedTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ScrapedTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, ScrapedTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ScrapedTransaction.
     * @param {ScrapedTransactionUpsertArgs} args - Arguments to update or create a ScrapedTransaction.
     * @example
     * // Update or create a ScrapedTransaction
     * const scrapedTransaction = await prisma.scrapedTransaction.upsert({
     *   create: {
     *     // ... data to create a ScrapedTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ScrapedTransaction we want to update
     *   }
     * })
     */
    upsert<T extends ScrapedTransactionUpsertArgs>(args: SelectSubset<T, ScrapedTransactionUpsertArgs<ExtArgs>>): Prisma__ScrapedTransactionClient<$Result.GetResult<Prisma.$ScrapedTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ScrapedTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionCountArgs} args - Arguments to filter ScrapedTransactions to count.
     * @example
     * // Count the number of ScrapedTransactions
     * const count = await prisma.scrapedTransaction.count({
     *   where: {
     *     // ... the filter for the ScrapedTransactions we want to count
     *   }
     * })
    **/
    count<T extends ScrapedTransactionCountArgs>(
      args?: Subset<T, ScrapedTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ScrapedTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ScrapedTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ScrapedTransactionAggregateArgs>(args: Subset<T, ScrapedTransactionAggregateArgs>): Prisma.PrismaPromise<GetScrapedTransactionAggregateType<T>>

    /**
     * Group by ScrapedTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ScrapedTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ScrapedTransactionGroupByArgs['orderBy'] }
        : { orderBy?: ScrapedTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ScrapedTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScrapedTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ScrapedTransaction model
   */
  readonly fields: ScrapedTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ScrapedTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ScrapedTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scrapingSession<T extends ScrapingSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSessionDefaultArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ScrapedTransaction model
   */
  interface ScrapedTransactionFieldRefs {
    readonly id: FieldRef<"ScrapedTransaction", 'String'>
    readonly scrapingSessionId: FieldRef<"ScrapedTransaction", 'String'>
    readonly transactionDate: FieldRef<"ScrapedTransaction", 'DateTime'>
    readonly postingDate: FieldRef<"ScrapedTransaction", 'DateTime'>
    readonly description: FieldRef<"ScrapedTransaction", 'String'>
    readonly amount: FieldRef<"ScrapedTransaction", 'Decimal'>
    readonly type: FieldRef<"ScrapedTransaction", 'String'>
    readonly balance: FieldRef<"ScrapedTransaction", 'Decimal'>
    readonly referenceNumber: FieldRef<"ScrapedTransaction", 'String'>
    readonly rawData: FieldRef<"ScrapedTransaction", 'Json'>
    readonly createdAt: FieldRef<"ScrapedTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ScrapedTransaction findUnique
   */
  export type ScrapedTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedTransaction to fetch.
     */
    where: ScrapedTransactionWhereUniqueInput
  }

  /**
   * ScrapedTransaction findUniqueOrThrow
   */
  export type ScrapedTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedTransaction to fetch.
     */
    where: ScrapedTransactionWhereUniqueInput
  }

  /**
   * ScrapedTransaction findFirst
   */
  export type ScrapedTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedTransaction to fetch.
     */
    where?: ScrapedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedTransactions to fetch.
     */
    orderBy?: ScrapedTransactionOrderByWithRelationInput | ScrapedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScrapedTransactions.
     */
    cursor?: ScrapedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScrapedTransactions.
     */
    distinct?: ScrapedTransactionScalarFieldEnum | ScrapedTransactionScalarFieldEnum[]
  }

  /**
   * ScrapedTransaction findFirstOrThrow
   */
  export type ScrapedTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedTransaction to fetch.
     */
    where?: ScrapedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedTransactions to fetch.
     */
    orderBy?: ScrapedTransactionOrderByWithRelationInput | ScrapedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScrapedTransactions.
     */
    cursor?: ScrapedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScrapedTransactions.
     */
    distinct?: ScrapedTransactionScalarFieldEnum | ScrapedTransactionScalarFieldEnum[]
  }

  /**
   * ScrapedTransaction findMany
   */
  export type ScrapedTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedTransactions to fetch.
     */
    where?: ScrapedTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedTransactions to fetch.
     */
    orderBy?: ScrapedTransactionOrderByWithRelationInput | ScrapedTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ScrapedTransactions.
     */
    cursor?: ScrapedTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedTransactions.
     */
    skip?: number
    distinct?: ScrapedTransactionScalarFieldEnum | ScrapedTransactionScalarFieldEnum[]
  }

  /**
   * ScrapedTransaction create
   */
  export type ScrapedTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a ScrapedTransaction.
     */
    data: XOR<ScrapedTransactionCreateInput, ScrapedTransactionUncheckedCreateInput>
  }

  /**
   * ScrapedTransaction createMany
   */
  export type ScrapedTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ScrapedTransactions.
     */
    data: ScrapedTransactionCreateManyInput | ScrapedTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ScrapedTransaction createManyAndReturn
   */
  export type ScrapedTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many ScrapedTransactions.
     */
    data: ScrapedTransactionCreateManyInput | ScrapedTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScrapedTransaction update
   */
  export type ScrapedTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a ScrapedTransaction.
     */
    data: XOR<ScrapedTransactionUpdateInput, ScrapedTransactionUncheckedUpdateInput>
    /**
     * Choose, which ScrapedTransaction to update.
     */
    where: ScrapedTransactionWhereUniqueInput
  }

  /**
   * ScrapedTransaction updateMany
   */
  export type ScrapedTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ScrapedTransactions.
     */
    data: XOR<ScrapedTransactionUpdateManyMutationInput, ScrapedTransactionUncheckedUpdateManyInput>
    /**
     * Filter which ScrapedTransactions to update
     */
    where?: ScrapedTransactionWhereInput
    /**
     * Limit how many ScrapedTransactions to update.
     */
    limit?: number
  }

  /**
   * ScrapedTransaction updateManyAndReturn
   */
  export type ScrapedTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * The data used to update ScrapedTransactions.
     */
    data: XOR<ScrapedTransactionUpdateManyMutationInput, ScrapedTransactionUncheckedUpdateManyInput>
    /**
     * Filter which ScrapedTransactions to update
     */
    where?: ScrapedTransactionWhereInput
    /**
     * Limit how many ScrapedTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScrapedTransaction upsert
   */
  export type ScrapedTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the ScrapedTransaction to update in case it exists.
     */
    where: ScrapedTransactionWhereUniqueInput
    /**
     * In case the ScrapedTransaction found by the `where` argument doesn't exist, create a new ScrapedTransaction with this data.
     */
    create: XOR<ScrapedTransactionCreateInput, ScrapedTransactionUncheckedCreateInput>
    /**
     * In case the ScrapedTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ScrapedTransactionUpdateInput, ScrapedTransactionUncheckedUpdateInput>
  }

  /**
   * ScrapedTransaction delete
   */
  export type ScrapedTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
    /**
     * Filter which ScrapedTransaction to delete.
     */
    where: ScrapedTransactionWhereUniqueInput
  }

  /**
   * ScrapedTransaction deleteMany
   */
  export type ScrapedTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScrapedTransactions to delete
     */
    where?: ScrapedTransactionWhereInput
    /**
     * Limit how many ScrapedTransactions to delete.
     */
    limit?: number
  }

  /**
   * ScrapedTransaction without action
   */
  export type ScrapedTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedTransaction
     */
    select?: ScrapedTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedTransaction
     */
    omit?: ScrapedTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedTransactionInclude<ExtArgs> | null
  }


  /**
   * Model ScrapedBalance
   */

  export type AggregateScrapedBalance = {
    _count: ScrapedBalanceCountAggregateOutputType | null
    _avg: ScrapedBalanceAvgAggregateOutputType | null
    _sum: ScrapedBalanceSumAggregateOutputType | null
    _min: ScrapedBalanceMinAggregateOutputType | null
    _max: ScrapedBalanceMaxAggregateOutputType | null
  }

  export type ScrapedBalanceAvgAggregateOutputType = {
    balance: Decimal | null
    availableBalance: Decimal | null
  }

  export type ScrapedBalanceSumAggregateOutputType = {
    balance: Decimal | null
    availableBalance: Decimal | null
  }

  export type ScrapedBalanceMinAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    accountNumber: string | null
    accountName: string | null
    balance: Decimal | null
    availableBalance: Decimal | null
    currency: string | null
    scrapedAt: Date | null
  }

  export type ScrapedBalanceMaxAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    accountNumber: string | null
    accountName: string | null
    balance: Decimal | null
    availableBalance: Decimal | null
    currency: string | null
    scrapedAt: Date | null
  }

  export type ScrapedBalanceCountAggregateOutputType = {
    id: number
    scrapingSessionId: number
    accountNumber: number
    accountName: number
    balance: number
    availableBalance: number
    currency: number
    scrapedAt: number
    _all: number
  }


  export type ScrapedBalanceAvgAggregateInputType = {
    balance?: true
    availableBalance?: true
  }

  export type ScrapedBalanceSumAggregateInputType = {
    balance?: true
    availableBalance?: true
  }

  export type ScrapedBalanceMinAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    accountNumber?: true
    accountName?: true
    balance?: true
    availableBalance?: true
    currency?: true
    scrapedAt?: true
  }

  export type ScrapedBalanceMaxAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    accountNumber?: true
    accountName?: true
    balance?: true
    availableBalance?: true
    currency?: true
    scrapedAt?: true
  }

  export type ScrapedBalanceCountAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    accountNumber?: true
    accountName?: true
    balance?: true
    availableBalance?: true
    currency?: true
    scrapedAt?: true
    _all?: true
  }

  export type ScrapedBalanceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScrapedBalance to aggregate.
     */
    where?: ScrapedBalanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedBalances to fetch.
     */
    orderBy?: ScrapedBalanceOrderByWithRelationInput | ScrapedBalanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ScrapedBalanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedBalances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedBalances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ScrapedBalances
    **/
    _count?: true | ScrapedBalanceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ScrapedBalanceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ScrapedBalanceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ScrapedBalanceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ScrapedBalanceMaxAggregateInputType
  }

  export type GetScrapedBalanceAggregateType<T extends ScrapedBalanceAggregateArgs> = {
        [P in keyof T & keyof AggregateScrapedBalance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateScrapedBalance[P]>
      : GetScalarType<T[P], AggregateScrapedBalance[P]>
  }




  export type ScrapedBalanceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScrapedBalanceWhereInput
    orderBy?: ScrapedBalanceOrderByWithAggregationInput | ScrapedBalanceOrderByWithAggregationInput[]
    by: ScrapedBalanceScalarFieldEnum[] | ScrapedBalanceScalarFieldEnum
    having?: ScrapedBalanceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ScrapedBalanceCountAggregateInputType | true
    _avg?: ScrapedBalanceAvgAggregateInputType
    _sum?: ScrapedBalanceSumAggregateInputType
    _min?: ScrapedBalanceMinAggregateInputType
    _max?: ScrapedBalanceMaxAggregateInputType
  }

  export type ScrapedBalanceGroupByOutputType = {
    id: string
    scrapingSessionId: string
    accountNumber: string | null
    accountName: string | null
    balance: Decimal
    availableBalance: Decimal | null
    currency: string
    scrapedAt: Date
    _count: ScrapedBalanceCountAggregateOutputType | null
    _avg: ScrapedBalanceAvgAggregateOutputType | null
    _sum: ScrapedBalanceSumAggregateOutputType | null
    _min: ScrapedBalanceMinAggregateOutputType | null
    _max: ScrapedBalanceMaxAggregateOutputType | null
  }

  type GetScrapedBalanceGroupByPayload<T extends ScrapedBalanceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ScrapedBalanceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ScrapedBalanceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ScrapedBalanceGroupByOutputType[P]>
            : GetScalarType<T[P], ScrapedBalanceGroupByOutputType[P]>
        }
      >
    >


  export type ScrapedBalanceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    accountNumber?: boolean
    accountName?: boolean
    balance?: boolean
    availableBalance?: boolean
    currency?: boolean
    scrapedAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapedBalance"]>

  export type ScrapedBalanceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    accountNumber?: boolean
    accountName?: boolean
    balance?: boolean
    availableBalance?: boolean
    currency?: boolean
    scrapedAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapedBalance"]>

  export type ScrapedBalanceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    accountNumber?: boolean
    accountName?: boolean
    balance?: boolean
    availableBalance?: boolean
    currency?: boolean
    scrapedAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["scrapedBalance"]>

  export type ScrapedBalanceSelectScalar = {
    id?: boolean
    scrapingSessionId?: boolean
    accountNumber?: boolean
    accountName?: boolean
    balance?: boolean
    availableBalance?: boolean
    currency?: boolean
    scrapedAt?: boolean
  }

  export type ScrapedBalanceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "scrapingSessionId" | "accountNumber" | "accountName" | "balance" | "availableBalance" | "currency" | "scrapedAt", ExtArgs["result"]["scrapedBalance"]>
  export type ScrapedBalanceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type ScrapedBalanceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type ScrapedBalanceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }

  export type $ScrapedBalancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ScrapedBalance"
    objects: {
      scrapingSession: Prisma.$ScrapingSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scrapingSessionId: string
      accountNumber: string | null
      accountName: string | null
      balance: Prisma.Decimal
      availableBalance: Prisma.Decimal | null
      currency: string
      scrapedAt: Date
    }, ExtArgs["result"]["scrapedBalance"]>
    composites: {}
  }

  type ScrapedBalanceGetPayload<S extends boolean | null | undefined | ScrapedBalanceDefaultArgs> = $Result.GetResult<Prisma.$ScrapedBalancePayload, S>

  type ScrapedBalanceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ScrapedBalanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ScrapedBalanceCountAggregateInputType | true
    }

  export interface ScrapedBalanceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ScrapedBalance'], meta: { name: 'ScrapedBalance' } }
    /**
     * Find zero or one ScrapedBalance that matches the filter.
     * @param {ScrapedBalanceFindUniqueArgs} args - Arguments to find a ScrapedBalance
     * @example
     * // Get one ScrapedBalance
     * const scrapedBalance = await prisma.scrapedBalance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ScrapedBalanceFindUniqueArgs>(args: SelectSubset<T, ScrapedBalanceFindUniqueArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ScrapedBalance that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ScrapedBalanceFindUniqueOrThrowArgs} args - Arguments to find a ScrapedBalance
     * @example
     * // Get one ScrapedBalance
     * const scrapedBalance = await prisma.scrapedBalance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ScrapedBalanceFindUniqueOrThrowArgs>(args: SelectSubset<T, ScrapedBalanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ScrapedBalance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceFindFirstArgs} args - Arguments to find a ScrapedBalance
     * @example
     * // Get one ScrapedBalance
     * const scrapedBalance = await prisma.scrapedBalance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ScrapedBalanceFindFirstArgs>(args?: SelectSubset<T, ScrapedBalanceFindFirstArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ScrapedBalance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceFindFirstOrThrowArgs} args - Arguments to find a ScrapedBalance
     * @example
     * // Get one ScrapedBalance
     * const scrapedBalance = await prisma.scrapedBalance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ScrapedBalanceFindFirstOrThrowArgs>(args?: SelectSubset<T, ScrapedBalanceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ScrapedBalances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ScrapedBalances
     * const scrapedBalances = await prisma.scrapedBalance.findMany()
     * 
     * // Get first 10 ScrapedBalances
     * const scrapedBalances = await prisma.scrapedBalance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const scrapedBalanceWithIdOnly = await prisma.scrapedBalance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ScrapedBalanceFindManyArgs>(args?: SelectSubset<T, ScrapedBalanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ScrapedBalance.
     * @param {ScrapedBalanceCreateArgs} args - Arguments to create a ScrapedBalance.
     * @example
     * // Create one ScrapedBalance
     * const ScrapedBalance = await prisma.scrapedBalance.create({
     *   data: {
     *     // ... data to create a ScrapedBalance
     *   }
     * })
     * 
     */
    create<T extends ScrapedBalanceCreateArgs>(args: SelectSubset<T, ScrapedBalanceCreateArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ScrapedBalances.
     * @param {ScrapedBalanceCreateManyArgs} args - Arguments to create many ScrapedBalances.
     * @example
     * // Create many ScrapedBalances
     * const scrapedBalance = await prisma.scrapedBalance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ScrapedBalanceCreateManyArgs>(args?: SelectSubset<T, ScrapedBalanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ScrapedBalances and returns the data saved in the database.
     * @param {ScrapedBalanceCreateManyAndReturnArgs} args - Arguments to create many ScrapedBalances.
     * @example
     * // Create many ScrapedBalances
     * const scrapedBalance = await prisma.scrapedBalance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ScrapedBalances and only return the `id`
     * const scrapedBalanceWithIdOnly = await prisma.scrapedBalance.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ScrapedBalanceCreateManyAndReturnArgs>(args?: SelectSubset<T, ScrapedBalanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ScrapedBalance.
     * @param {ScrapedBalanceDeleteArgs} args - Arguments to delete one ScrapedBalance.
     * @example
     * // Delete one ScrapedBalance
     * const ScrapedBalance = await prisma.scrapedBalance.delete({
     *   where: {
     *     // ... filter to delete one ScrapedBalance
     *   }
     * })
     * 
     */
    delete<T extends ScrapedBalanceDeleteArgs>(args: SelectSubset<T, ScrapedBalanceDeleteArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ScrapedBalance.
     * @param {ScrapedBalanceUpdateArgs} args - Arguments to update one ScrapedBalance.
     * @example
     * // Update one ScrapedBalance
     * const scrapedBalance = await prisma.scrapedBalance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ScrapedBalanceUpdateArgs>(args: SelectSubset<T, ScrapedBalanceUpdateArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ScrapedBalances.
     * @param {ScrapedBalanceDeleteManyArgs} args - Arguments to filter ScrapedBalances to delete.
     * @example
     * // Delete a few ScrapedBalances
     * const { count } = await prisma.scrapedBalance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ScrapedBalanceDeleteManyArgs>(args?: SelectSubset<T, ScrapedBalanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScrapedBalances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ScrapedBalances
     * const scrapedBalance = await prisma.scrapedBalance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ScrapedBalanceUpdateManyArgs>(args: SelectSubset<T, ScrapedBalanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScrapedBalances and returns the data updated in the database.
     * @param {ScrapedBalanceUpdateManyAndReturnArgs} args - Arguments to update many ScrapedBalances.
     * @example
     * // Update many ScrapedBalances
     * const scrapedBalance = await prisma.scrapedBalance.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ScrapedBalances and only return the `id`
     * const scrapedBalanceWithIdOnly = await prisma.scrapedBalance.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ScrapedBalanceUpdateManyAndReturnArgs>(args: SelectSubset<T, ScrapedBalanceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ScrapedBalance.
     * @param {ScrapedBalanceUpsertArgs} args - Arguments to update or create a ScrapedBalance.
     * @example
     * // Update or create a ScrapedBalance
     * const scrapedBalance = await prisma.scrapedBalance.upsert({
     *   create: {
     *     // ... data to create a ScrapedBalance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ScrapedBalance we want to update
     *   }
     * })
     */
    upsert<T extends ScrapedBalanceUpsertArgs>(args: SelectSubset<T, ScrapedBalanceUpsertArgs<ExtArgs>>): Prisma__ScrapedBalanceClient<$Result.GetResult<Prisma.$ScrapedBalancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ScrapedBalances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceCountArgs} args - Arguments to filter ScrapedBalances to count.
     * @example
     * // Count the number of ScrapedBalances
     * const count = await prisma.scrapedBalance.count({
     *   where: {
     *     // ... the filter for the ScrapedBalances we want to count
     *   }
     * })
    **/
    count<T extends ScrapedBalanceCountArgs>(
      args?: Subset<T, ScrapedBalanceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ScrapedBalanceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ScrapedBalance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ScrapedBalanceAggregateArgs>(args: Subset<T, ScrapedBalanceAggregateArgs>): Prisma.PrismaPromise<GetScrapedBalanceAggregateType<T>>

    /**
     * Group by ScrapedBalance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScrapedBalanceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ScrapedBalanceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ScrapedBalanceGroupByArgs['orderBy'] }
        : { orderBy?: ScrapedBalanceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ScrapedBalanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScrapedBalanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ScrapedBalance model
   */
  readonly fields: ScrapedBalanceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ScrapedBalance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ScrapedBalanceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scrapingSession<T extends ScrapingSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSessionDefaultArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ScrapedBalance model
   */
  interface ScrapedBalanceFieldRefs {
    readonly id: FieldRef<"ScrapedBalance", 'String'>
    readonly scrapingSessionId: FieldRef<"ScrapedBalance", 'String'>
    readonly accountNumber: FieldRef<"ScrapedBalance", 'String'>
    readonly accountName: FieldRef<"ScrapedBalance", 'String'>
    readonly balance: FieldRef<"ScrapedBalance", 'Decimal'>
    readonly availableBalance: FieldRef<"ScrapedBalance", 'Decimal'>
    readonly currency: FieldRef<"ScrapedBalance", 'String'>
    readonly scrapedAt: FieldRef<"ScrapedBalance", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ScrapedBalance findUnique
   */
  export type ScrapedBalanceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedBalance to fetch.
     */
    where: ScrapedBalanceWhereUniqueInput
  }

  /**
   * ScrapedBalance findUniqueOrThrow
   */
  export type ScrapedBalanceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedBalance to fetch.
     */
    where: ScrapedBalanceWhereUniqueInput
  }

  /**
   * ScrapedBalance findFirst
   */
  export type ScrapedBalanceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedBalance to fetch.
     */
    where?: ScrapedBalanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedBalances to fetch.
     */
    orderBy?: ScrapedBalanceOrderByWithRelationInput | ScrapedBalanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScrapedBalances.
     */
    cursor?: ScrapedBalanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedBalances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedBalances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScrapedBalances.
     */
    distinct?: ScrapedBalanceScalarFieldEnum | ScrapedBalanceScalarFieldEnum[]
  }

  /**
   * ScrapedBalance findFirstOrThrow
   */
  export type ScrapedBalanceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedBalance to fetch.
     */
    where?: ScrapedBalanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedBalances to fetch.
     */
    orderBy?: ScrapedBalanceOrderByWithRelationInput | ScrapedBalanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScrapedBalances.
     */
    cursor?: ScrapedBalanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedBalances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedBalances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScrapedBalances.
     */
    distinct?: ScrapedBalanceScalarFieldEnum | ScrapedBalanceScalarFieldEnum[]
  }

  /**
   * ScrapedBalance findMany
   */
  export type ScrapedBalanceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * Filter, which ScrapedBalances to fetch.
     */
    where?: ScrapedBalanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScrapedBalances to fetch.
     */
    orderBy?: ScrapedBalanceOrderByWithRelationInput | ScrapedBalanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ScrapedBalances.
     */
    cursor?: ScrapedBalanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScrapedBalances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScrapedBalances.
     */
    skip?: number
    distinct?: ScrapedBalanceScalarFieldEnum | ScrapedBalanceScalarFieldEnum[]
  }

  /**
   * ScrapedBalance create
   */
  export type ScrapedBalanceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * The data needed to create a ScrapedBalance.
     */
    data: XOR<ScrapedBalanceCreateInput, ScrapedBalanceUncheckedCreateInput>
  }

  /**
   * ScrapedBalance createMany
   */
  export type ScrapedBalanceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ScrapedBalances.
     */
    data: ScrapedBalanceCreateManyInput | ScrapedBalanceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ScrapedBalance createManyAndReturn
   */
  export type ScrapedBalanceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * The data used to create many ScrapedBalances.
     */
    data: ScrapedBalanceCreateManyInput | ScrapedBalanceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScrapedBalance update
   */
  export type ScrapedBalanceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * The data needed to update a ScrapedBalance.
     */
    data: XOR<ScrapedBalanceUpdateInput, ScrapedBalanceUncheckedUpdateInput>
    /**
     * Choose, which ScrapedBalance to update.
     */
    where: ScrapedBalanceWhereUniqueInput
  }

  /**
   * ScrapedBalance updateMany
   */
  export type ScrapedBalanceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ScrapedBalances.
     */
    data: XOR<ScrapedBalanceUpdateManyMutationInput, ScrapedBalanceUncheckedUpdateManyInput>
    /**
     * Filter which ScrapedBalances to update
     */
    where?: ScrapedBalanceWhereInput
    /**
     * Limit how many ScrapedBalances to update.
     */
    limit?: number
  }

  /**
   * ScrapedBalance updateManyAndReturn
   */
  export type ScrapedBalanceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * The data used to update ScrapedBalances.
     */
    data: XOR<ScrapedBalanceUpdateManyMutationInput, ScrapedBalanceUncheckedUpdateManyInput>
    /**
     * Filter which ScrapedBalances to update
     */
    where?: ScrapedBalanceWhereInput
    /**
     * Limit how many ScrapedBalances to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScrapedBalance upsert
   */
  export type ScrapedBalanceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * The filter to search for the ScrapedBalance to update in case it exists.
     */
    where: ScrapedBalanceWhereUniqueInput
    /**
     * In case the ScrapedBalance found by the `where` argument doesn't exist, create a new ScrapedBalance with this data.
     */
    create: XOR<ScrapedBalanceCreateInput, ScrapedBalanceUncheckedCreateInput>
    /**
     * In case the ScrapedBalance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ScrapedBalanceUpdateInput, ScrapedBalanceUncheckedUpdateInput>
  }

  /**
   * ScrapedBalance delete
   */
  export type ScrapedBalanceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
    /**
     * Filter which ScrapedBalance to delete.
     */
    where: ScrapedBalanceWhereUniqueInput
  }

  /**
   * ScrapedBalance deleteMany
   */
  export type ScrapedBalanceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScrapedBalances to delete
     */
    where?: ScrapedBalanceWhereInput
    /**
     * Limit how many ScrapedBalances to delete.
     */
    limit?: number
  }

  /**
   * ScrapedBalance without action
   */
  export type ScrapedBalanceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScrapedBalance
     */
    select?: ScrapedBalanceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ScrapedBalance
     */
    omit?: ScrapedBalanceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScrapedBalanceInclude<ExtArgs> | null
  }


  /**
   * Model BankMutation
   */

  export type AggregateBankMutation = {
    _count: BankMutationCountAggregateOutputType | null
    _avg: BankMutationAvgAggregateOutputType | null
    _sum: BankMutationSumAggregateOutputType | null
    _min: BankMutationMinAggregateOutputType | null
    _max: BankMutationMaxAggregateOutputType | null
  }

  export type BankMutationAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type BankMutationSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type BankMutationMinAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    type: $Enums.MutationType | null
    status: $Enums.MutationStatus | null
    fromAccount: string | null
    toAccount: string | null
    toBankCode: string | null
    toAccountName: string | null
    amount: Decimal | null
    description: string | null
    referenceNumber: string | null
    otpRequired: boolean | null
    otpCode: string | null
    transactionId: string | null
    receiptUrl: string | null
    errorMessage: string | null
    submittedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type BankMutationMaxAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    type: $Enums.MutationType | null
    status: $Enums.MutationStatus | null
    fromAccount: string | null
    toAccount: string | null
    toBankCode: string | null
    toAccountName: string | null
    amount: Decimal | null
    description: string | null
    referenceNumber: string | null
    otpRequired: boolean | null
    otpCode: string | null
    transactionId: string | null
    receiptUrl: string | null
    errorMessage: string | null
    submittedAt: Date | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type BankMutationCountAggregateOutputType = {
    id: number
    scrapingSessionId: number
    type: number
    status: number
    fromAccount: number
    toAccount: number
    toBankCode: number
    toAccountName: number
    amount: number
    description: number
    referenceNumber: number
    otpRequired: number
    otpCode: number
    transactionId: number
    receiptUrl: number
    errorMessage: number
    submittedAt: number
    completedAt: number
    createdAt: number
    _all: number
  }


  export type BankMutationAvgAggregateInputType = {
    amount?: true
  }

  export type BankMutationSumAggregateInputType = {
    amount?: true
  }

  export type BankMutationMinAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    type?: true
    status?: true
    fromAccount?: true
    toAccount?: true
    toBankCode?: true
    toAccountName?: true
    amount?: true
    description?: true
    referenceNumber?: true
    otpRequired?: true
    otpCode?: true
    transactionId?: true
    receiptUrl?: true
    errorMessage?: true
    submittedAt?: true
    completedAt?: true
    createdAt?: true
  }

  export type BankMutationMaxAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    type?: true
    status?: true
    fromAccount?: true
    toAccount?: true
    toBankCode?: true
    toAccountName?: true
    amount?: true
    description?: true
    referenceNumber?: true
    otpRequired?: true
    otpCode?: true
    transactionId?: true
    receiptUrl?: true
    errorMessage?: true
    submittedAt?: true
    completedAt?: true
    createdAt?: true
  }

  export type BankMutationCountAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    type?: true
    status?: true
    fromAccount?: true
    toAccount?: true
    toBankCode?: true
    toAccountName?: true
    amount?: true
    description?: true
    referenceNumber?: true
    otpRequired?: true
    otpCode?: true
    transactionId?: true
    receiptUrl?: true
    errorMessage?: true
    submittedAt?: true
    completedAt?: true
    createdAt?: true
    _all?: true
  }

  export type BankMutationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BankMutation to aggregate.
     */
    where?: BankMutationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankMutations to fetch.
     */
    orderBy?: BankMutationOrderByWithRelationInput | BankMutationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BankMutationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankMutations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankMutations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BankMutations
    **/
    _count?: true | BankMutationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BankMutationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BankMutationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BankMutationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BankMutationMaxAggregateInputType
  }

  export type GetBankMutationAggregateType<T extends BankMutationAggregateArgs> = {
        [P in keyof T & keyof AggregateBankMutation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBankMutation[P]>
      : GetScalarType<T[P], AggregateBankMutation[P]>
  }




  export type BankMutationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BankMutationWhereInput
    orderBy?: BankMutationOrderByWithAggregationInput | BankMutationOrderByWithAggregationInput[]
    by: BankMutationScalarFieldEnum[] | BankMutationScalarFieldEnum
    having?: BankMutationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BankMutationCountAggregateInputType | true
    _avg?: BankMutationAvgAggregateInputType
    _sum?: BankMutationSumAggregateInputType
    _min?: BankMutationMinAggregateInputType
    _max?: BankMutationMaxAggregateInputType
  }

  export type BankMutationGroupByOutputType = {
    id: string
    scrapingSessionId: string
    type: $Enums.MutationType
    status: $Enums.MutationStatus
    fromAccount: string | null
    toAccount: string | null
    toBankCode: string | null
    toAccountName: string | null
    amount: Decimal
    description: string | null
    referenceNumber: string | null
    otpRequired: boolean
    otpCode: string | null
    transactionId: string | null
    receiptUrl: string | null
    errorMessage: string | null
    submittedAt: Date | null
    completedAt: Date | null
    createdAt: Date
    _count: BankMutationCountAggregateOutputType | null
    _avg: BankMutationAvgAggregateOutputType | null
    _sum: BankMutationSumAggregateOutputType | null
    _min: BankMutationMinAggregateOutputType | null
    _max: BankMutationMaxAggregateOutputType | null
  }

  type GetBankMutationGroupByPayload<T extends BankMutationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BankMutationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BankMutationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BankMutationGroupByOutputType[P]>
            : GetScalarType<T[P], BankMutationGroupByOutputType[P]>
        }
      >
    >


  export type BankMutationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    type?: boolean
    status?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    toBankCode?: boolean
    toAccountName?: boolean
    amount?: boolean
    description?: boolean
    referenceNumber?: boolean
    otpRequired?: boolean
    otpCode?: boolean
    transactionId?: boolean
    receiptUrl?: boolean
    errorMessage?: boolean
    submittedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bankMutation"]>

  export type BankMutationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    type?: boolean
    status?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    toBankCode?: boolean
    toAccountName?: boolean
    amount?: boolean
    description?: boolean
    referenceNumber?: boolean
    otpRequired?: boolean
    otpCode?: boolean
    transactionId?: boolean
    receiptUrl?: boolean
    errorMessage?: boolean
    submittedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bankMutation"]>

  export type BankMutationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    type?: boolean
    status?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    toBankCode?: boolean
    toAccountName?: boolean
    amount?: boolean
    description?: boolean
    referenceNumber?: boolean
    otpRequired?: boolean
    otpCode?: boolean
    transactionId?: boolean
    receiptUrl?: boolean
    errorMessage?: boolean
    submittedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bankMutation"]>

  export type BankMutationSelectScalar = {
    id?: boolean
    scrapingSessionId?: boolean
    type?: boolean
    status?: boolean
    fromAccount?: boolean
    toAccount?: boolean
    toBankCode?: boolean
    toAccountName?: boolean
    amount?: boolean
    description?: boolean
    referenceNumber?: boolean
    otpRequired?: boolean
    otpCode?: boolean
    transactionId?: boolean
    receiptUrl?: boolean
    errorMessage?: boolean
    submittedAt?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }

  export type BankMutationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "scrapingSessionId" | "type" | "status" | "fromAccount" | "toAccount" | "toBankCode" | "toAccountName" | "amount" | "description" | "referenceNumber" | "otpRequired" | "otpCode" | "transactionId" | "receiptUrl" | "errorMessage" | "submittedAt" | "completedAt" | "createdAt", ExtArgs["result"]["bankMutation"]>
  export type BankMutationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type BankMutationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }
  export type BankMutationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scrapingSession?: boolean | ScrapingSessionDefaultArgs<ExtArgs>
  }

  export type $BankMutationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BankMutation"
    objects: {
      scrapingSession: Prisma.$ScrapingSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scrapingSessionId: string
      type: $Enums.MutationType
      status: $Enums.MutationStatus
      fromAccount: string | null
      toAccount: string | null
      toBankCode: string | null
      toAccountName: string | null
      amount: Prisma.Decimal
      description: string | null
      referenceNumber: string | null
      otpRequired: boolean
      otpCode: string | null
      transactionId: string | null
      receiptUrl: string | null
      errorMessage: string | null
      submittedAt: Date | null
      completedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["bankMutation"]>
    composites: {}
  }

  type BankMutationGetPayload<S extends boolean | null | undefined | BankMutationDefaultArgs> = $Result.GetResult<Prisma.$BankMutationPayload, S>

  type BankMutationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BankMutationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BankMutationCountAggregateInputType | true
    }

  export interface BankMutationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BankMutation'], meta: { name: 'BankMutation' } }
    /**
     * Find zero or one BankMutation that matches the filter.
     * @param {BankMutationFindUniqueArgs} args - Arguments to find a BankMutation
     * @example
     * // Get one BankMutation
     * const bankMutation = await prisma.bankMutation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BankMutationFindUniqueArgs>(args: SelectSubset<T, BankMutationFindUniqueArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BankMutation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BankMutationFindUniqueOrThrowArgs} args - Arguments to find a BankMutation
     * @example
     * // Get one BankMutation
     * const bankMutation = await prisma.bankMutation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BankMutationFindUniqueOrThrowArgs>(args: SelectSubset<T, BankMutationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BankMutation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationFindFirstArgs} args - Arguments to find a BankMutation
     * @example
     * // Get one BankMutation
     * const bankMutation = await prisma.bankMutation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BankMutationFindFirstArgs>(args?: SelectSubset<T, BankMutationFindFirstArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BankMutation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationFindFirstOrThrowArgs} args - Arguments to find a BankMutation
     * @example
     * // Get one BankMutation
     * const bankMutation = await prisma.bankMutation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BankMutationFindFirstOrThrowArgs>(args?: SelectSubset<T, BankMutationFindFirstOrThrowArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BankMutations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BankMutations
     * const bankMutations = await prisma.bankMutation.findMany()
     * 
     * // Get first 10 BankMutations
     * const bankMutations = await prisma.bankMutation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bankMutationWithIdOnly = await prisma.bankMutation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BankMutationFindManyArgs>(args?: SelectSubset<T, BankMutationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BankMutation.
     * @param {BankMutationCreateArgs} args - Arguments to create a BankMutation.
     * @example
     * // Create one BankMutation
     * const BankMutation = await prisma.bankMutation.create({
     *   data: {
     *     // ... data to create a BankMutation
     *   }
     * })
     * 
     */
    create<T extends BankMutationCreateArgs>(args: SelectSubset<T, BankMutationCreateArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BankMutations.
     * @param {BankMutationCreateManyArgs} args - Arguments to create many BankMutations.
     * @example
     * // Create many BankMutations
     * const bankMutation = await prisma.bankMutation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BankMutationCreateManyArgs>(args?: SelectSubset<T, BankMutationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BankMutations and returns the data saved in the database.
     * @param {BankMutationCreateManyAndReturnArgs} args - Arguments to create many BankMutations.
     * @example
     * // Create many BankMutations
     * const bankMutation = await prisma.bankMutation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BankMutations and only return the `id`
     * const bankMutationWithIdOnly = await prisma.bankMutation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BankMutationCreateManyAndReturnArgs>(args?: SelectSubset<T, BankMutationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BankMutation.
     * @param {BankMutationDeleteArgs} args - Arguments to delete one BankMutation.
     * @example
     * // Delete one BankMutation
     * const BankMutation = await prisma.bankMutation.delete({
     *   where: {
     *     // ... filter to delete one BankMutation
     *   }
     * })
     * 
     */
    delete<T extends BankMutationDeleteArgs>(args: SelectSubset<T, BankMutationDeleteArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BankMutation.
     * @param {BankMutationUpdateArgs} args - Arguments to update one BankMutation.
     * @example
     * // Update one BankMutation
     * const bankMutation = await prisma.bankMutation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BankMutationUpdateArgs>(args: SelectSubset<T, BankMutationUpdateArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BankMutations.
     * @param {BankMutationDeleteManyArgs} args - Arguments to filter BankMutations to delete.
     * @example
     * // Delete a few BankMutations
     * const { count } = await prisma.bankMutation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BankMutationDeleteManyArgs>(args?: SelectSubset<T, BankMutationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BankMutations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BankMutations
     * const bankMutation = await prisma.bankMutation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BankMutationUpdateManyArgs>(args: SelectSubset<T, BankMutationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BankMutations and returns the data updated in the database.
     * @param {BankMutationUpdateManyAndReturnArgs} args - Arguments to update many BankMutations.
     * @example
     * // Update many BankMutations
     * const bankMutation = await prisma.bankMutation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BankMutations and only return the `id`
     * const bankMutationWithIdOnly = await prisma.bankMutation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BankMutationUpdateManyAndReturnArgs>(args: SelectSubset<T, BankMutationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BankMutation.
     * @param {BankMutationUpsertArgs} args - Arguments to update or create a BankMutation.
     * @example
     * // Update or create a BankMutation
     * const bankMutation = await prisma.bankMutation.upsert({
     *   create: {
     *     // ... data to create a BankMutation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BankMutation we want to update
     *   }
     * })
     */
    upsert<T extends BankMutationUpsertArgs>(args: SelectSubset<T, BankMutationUpsertArgs<ExtArgs>>): Prisma__BankMutationClient<$Result.GetResult<Prisma.$BankMutationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BankMutations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationCountArgs} args - Arguments to filter BankMutations to count.
     * @example
     * // Count the number of BankMutations
     * const count = await prisma.bankMutation.count({
     *   where: {
     *     // ... the filter for the BankMutations we want to count
     *   }
     * })
    **/
    count<T extends BankMutationCountArgs>(
      args?: Subset<T, BankMutationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BankMutationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BankMutation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BankMutationAggregateArgs>(args: Subset<T, BankMutationAggregateArgs>): Prisma.PrismaPromise<GetBankMutationAggregateType<T>>

    /**
     * Group by BankMutation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankMutationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BankMutationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BankMutationGroupByArgs['orderBy'] }
        : { orderBy?: BankMutationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BankMutationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBankMutationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BankMutation model
   */
  readonly fields: BankMutationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BankMutation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BankMutationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scrapingSession<T extends ScrapingSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ScrapingSessionDefaultArgs<ExtArgs>>): Prisma__ScrapingSessionClient<$Result.GetResult<Prisma.$ScrapingSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BankMutation model
   */
  interface BankMutationFieldRefs {
    readonly id: FieldRef<"BankMutation", 'String'>
    readonly scrapingSessionId: FieldRef<"BankMutation", 'String'>
    readonly type: FieldRef<"BankMutation", 'MutationType'>
    readonly status: FieldRef<"BankMutation", 'MutationStatus'>
    readonly fromAccount: FieldRef<"BankMutation", 'String'>
    readonly toAccount: FieldRef<"BankMutation", 'String'>
    readonly toBankCode: FieldRef<"BankMutation", 'String'>
    readonly toAccountName: FieldRef<"BankMutation", 'String'>
    readonly amount: FieldRef<"BankMutation", 'Decimal'>
    readonly description: FieldRef<"BankMutation", 'String'>
    readonly referenceNumber: FieldRef<"BankMutation", 'String'>
    readonly otpRequired: FieldRef<"BankMutation", 'Boolean'>
    readonly otpCode: FieldRef<"BankMutation", 'String'>
    readonly transactionId: FieldRef<"BankMutation", 'String'>
    readonly receiptUrl: FieldRef<"BankMutation", 'String'>
    readonly errorMessage: FieldRef<"BankMutation", 'String'>
    readonly submittedAt: FieldRef<"BankMutation", 'DateTime'>
    readonly completedAt: FieldRef<"BankMutation", 'DateTime'>
    readonly createdAt: FieldRef<"BankMutation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BankMutation findUnique
   */
  export type BankMutationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * Filter, which BankMutation to fetch.
     */
    where: BankMutationWhereUniqueInput
  }

  /**
   * BankMutation findUniqueOrThrow
   */
  export type BankMutationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * Filter, which BankMutation to fetch.
     */
    where: BankMutationWhereUniqueInput
  }

  /**
   * BankMutation findFirst
   */
  export type BankMutationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * Filter, which BankMutation to fetch.
     */
    where?: BankMutationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankMutations to fetch.
     */
    orderBy?: BankMutationOrderByWithRelationInput | BankMutationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BankMutations.
     */
    cursor?: BankMutationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankMutations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankMutations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BankMutations.
     */
    distinct?: BankMutationScalarFieldEnum | BankMutationScalarFieldEnum[]
  }

  /**
   * BankMutation findFirstOrThrow
   */
  export type BankMutationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * Filter, which BankMutation to fetch.
     */
    where?: BankMutationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankMutations to fetch.
     */
    orderBy?: BankMutationOrderByWithRelationInput | BankMutationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BankMutations.
     */
    cursor?: BankMutationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankMutations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankMutations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BankMutations.
     */
    distinct?: BankMutationScalarFieldEnum | BankMutationScalarFieldEnum[]
  }

  /**
   * BankMutation findMany
   */
  export type BankMutationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * Filter, which BankMutations to fetch.
     */
    where?: BankMutationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankMutations to fetch.
     */
    orderBy?: BankMutationOrderByWithRelationInput | BankMutationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BankMutations.
     */
    cursor?: BankMutationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankMutations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankMutations.
     */
    skip?: number
    distinct?: BankMutationScalarFieldEnum | BankMutationScalarFieldEnum[]
  }

  /**
   * BankMutation create
   */
  export type BankMutationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * The data needed to create a BankMutation.
     */
    data: XOR<BankMutationCreateInput, BankMutationUncheckedCreateInput>
  }

  /**
   * BankMutation createMany
   */
  export type BankMutationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BankMutations.
     */
    data: BankMutationCreateManyInput | BankMutationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BankMutation createManyAndReturn
   */
  export type BankMutationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * The data used to create many BankMutations.
     */
    data: BankMutationCreateManyInput | BankMutationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BankMutation update
   */
  export type BankMutationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * The data needed to update a BankMutation.
     */
    data: XOR<BankMutationUpdateInput, BankMutationUncheckedUpdateInput>
    /**
     * Choose, which BankMutation to update.
     */
    where: BankMutationWhereUniqueInput
  }

  /**
   * BankMutation updateMany
   */
  export type BankMutationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BankMutations.
     */
    data: XOR<BankMutationUpdateManyMutationInput, BankMutationUncheckedUpdateManyInput>
    /**
     * Filter which BankMutations to update
     */
    where?: BankMutationWhereInput
    /**
     * Limit how many BankMutations to update.
     */
    limit?: number
  }

  /**
   * BankMutation updateManyAndReturn
   */
  export type BankMutationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * The data used to update BankMutations.
     */
    data: XOR<BankMutationUpdateManyMutationInput, BankMutationUncheckedUpdateManyInput>
    /**
     * Filter which BankMutations to update
     */
    where?: BankMutationWhereInput
    /**
     * Limit how many BankMutations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BankMutation upsert
   */
  export type BankMutationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * The filter to search for the BankMutation to update in case it exists.
     */
    where: BankMutationWhereUniqueInput
    /**
     * In case the BankMutation found by the `where` argument doesn't exist, create a new BankMutation with this data.
     */
    create: XOR<BankMutationCreateInput, BankMutationUncheckedCreateInput>
    /**
     * In case the BankMutation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BankMutationUpdateInput, BankMutationUncheckedUpdateInput>
  }

  /**
   * BankMutation delete
   */
  export type BankMutationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
    /**
     * Filter which BankMutation to delete.
     */
    where: BankMutationWhereUniqueInput
  }

  /**
   * BankMutation deleteMany
   */
  export type BankMutationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BankMutations to delete
     */
    where?: BankMutationWhereInput
    /**
     * Limit how many BankMutations to delete.
     */
    limit?: number
  }

  /**
   * BankMutation without action
   */
  export type BankMutationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankMutation
     */
    select?: BankMutationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankMutation
     */
    omit?: BankMutationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankMutationInclude<ExtArgs> | null
  }


  /**
   * Model Report
   */

  export type AggregateReport = {
    _count: ReportCountAggregateOutputType | null
    _avg: ReportAvgAggregateOutputType | null
    _sum: ReportSumAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  export type ReportAvgAggregateOutputType = {
    fileSize: number | null
  }

  export type ReportSumAggregateOutputType = {
    fileSize: number | null
  }

  export type ReportMinAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    format: $Enums.ReportFormat | null
    fileUrl: string | null
    fileName: string | null
    fileSize: number | null
    generatedAt: Date | null
    expiresAt: Date | null
  }

  export type ReportMaxAggregateOutputType = {
    id: string | null
    scrapingSessionId: string | null
    format: $Enums.ReportFormat | null
    fileUrl: string | null
    fileName: string | null
    fileSize: number | null
    generatedAt: Date | null
    expiresAt: Date | null
  }

  export type ReportCountAggregateOutputType = {
    id: number
    scrapingSessionId: number
    format: number
    fileUrl: number
    fileName: number
    fileSize: number
    summary: number
    generatedAt: number
    expiresAt: number
    _all: number
  }


  export type ReportAvgAggregateInputType = {
    fileSize?: true
  }

  export type ReportSumAggregateInputType = {
    fileSize?: true
  }

  export type ReportMinAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    format?: true
    fileUrl?: true
    fileName?: true
    fileSize?: true
    generatedAt?: true
    expiresAt?: true
  }

  export type ReportMaxAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    format?: true
    fileUrl?: true
    fileName?: true
    fileSize?: true
    generatedAt?: true
    expiresAt?: true
  }

  export type ReportCountAggregateInputType = {
    id?: true
    scrapingSessionId?: true
    format?: true
    fileUrl?: true
    fileName?: true
    fileSize?: true
    summary?: true
    generatedAt?: true
    expiresAt?: true
    _all?: true
  }

  export type ReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Report to aggregate.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reports
    **/
    _count?: true | ReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReportMaxAggregateInputType
  }

  export type GetReportAggregateType<T extends ReportAggregateArgs> = {
        [P in keyof T & keyof AggregateReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReport[P]>
      : GetScalarType<T[P], AggregateReport[P]>
  }




  export type ReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportWhereInput
    orderBy?: ReportOrderByWithAggregationInput | ReportOrderByWithAggregationInput[]
    by: ReportScalarFieldEnum[] | ReportScalarFieldEnum
    having?: ReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReportCountAggregateInputType | true
    _avg?: ReportAvgAggregateInputType
    _sum?: ReportSumAggregateInputType
    _min?: ReportMinAggregateInputType
    _max?: ReportMaxAggregateInputType
  }

  export type ReportGroupByOutputType = {
    id: string
    scrapingSessionId: string
    format: $Enums.ReportFormat
    fileUrl: string | null
    fileName: string | null
    fileSize: number | null
    summary: JsonValue | null
    generatedAt: Date
    expiresAt: Date | null
    _count: ReportCountAggregateOutputType | null
    _avg: ReportAvgAggregateOutputType | null
    _sum: ReportSumAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  type GetReportGroupByPayload<T extends ReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReportGroupByOutputType[P]>
            : GetScalarType<T[P], ReportGroupByOutputType[P]>
        }
      >
    >


  export type ReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    format?: boolean
    fileUrl?: boolean
    fileName?: boolean
    fileSize?: boolean
    summary?: boolean
    generatedAt?: boolean
    expiresAt?: boolean
  }, ExtArgs["result"]["report"]>

  export type ReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    format?: boolean
    fileUrl?: boolean
    fileName?: boolean
    fileSize?: boolean
    summary?: boolean
    generatedAt?: boolean
    expiresAt?: boolean
  }, ExtArgs["result"]["report"]>

  export type ReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    scrapingSessionId?: boolean
    format?: boolean
    fileUrl?: boolean
    fileName?: boolean
    fileSize?: boolean
    summary?: boolean
    generatedAt?: boolean
    expiresAt?: boolean
  }, ExtArgs["result"]["report"]>

  export type ReportSelectScalar = {
    id?: boolean
    scrapingSessionId?: boolean
    format?: boolean
    fileUrl?: boolean
    fileName?: boolean
    fileSize?: boolean
    summary?: boolean
    generatedAt?: boolean
    expiresAt?: boolean
  }

  export type ReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "scrapingSessionId" | "format" | "fileUrl" | "fileName" | "fileSize" | "summary" | "generatedAt" | "expiresAt", ExtArgs["result"]["report"]>

  export type $ReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Report"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      scrapingSessionId: string
      format: $Enums.ReportFormat
      fileUrl: string | null
      fileName: string | null
      fileSize: number | null
      summary: Prisma.JsonValue | null
      generatedAt: Date
      expiresAt: Date | null
    }, ExtArgs["result"]["report"]>
    composites: {}
  }

  type ReportGetPayload<S extends boolean | null | undefined | ReportDefaultArgs> = $Result.GetResult<Prisma.$ReportPayload, S>

  type ReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReportCountAggregateInputType | true
    }

  export interface ReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Report'], meta: { name: 'Report' } }
    /**
     * Find zero or one Report that matches the filter.
     * @param {ReportFindUniqueArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReportFindUniqueArgs>(args: SelectSubset<T, ReportFindUniqueArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Report that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReportFindUniqueOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReportFindUniqueOrThrowArgs>(args: SelectSubset<T, ReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Report that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReportFindFirstArgs>(args?: SelectSubset<T, ReportFindFirstArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Report that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReportFindFirstOrThrowArgs>(args?: SelectSubset<T, ReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reports
     * const reports = await prisma.report.findMany()
     * 
     * // Get first 10 Reports
     * const reports = await prisma.report.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reportWithIdOnly = await prisma.report.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReportFindManyArgs>(args?: SelectSubset<T, ReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Report.
     * @param {ReportCreateArgs} args - Arguments to create a Report.
     * @example
     * // Create one Report
     * const Report = await prisma.report.create({
     *   data: {
     *     // ... data to create a Report
     *   }
     * })
     * 
     */
    create<T extends ReportCreateArgs>(args: SelectSubset<T, ReportCreateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reports.
     * @param {ReportCreateManyArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReportCreateManyArgs>(args?: SelectSubset<T, ReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reports and returns the data saved in the database.
     * @param {ReportCreateManyAndReturnArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReportCreateManyAndReturnArgs>(args?: SelectSubset<T, ReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Report.
     * @param {ReportDeleteArgs} args - Arguments to delete one Report.
     * @example
     * // Delete one Report
     * const Report = await prisma.report.delete({
     *   where: {
     *     // ... filter to delete one Report
     *   }
     * })
     * 
     */
    delete<T extends ReportDeleteArgs>(args: SelectSubset<T, ReportDeleteArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Report.
     * @param {ReportUpdateArgs} args - Arguments to update one Report.
     * @example
     * // Update one Report
     * const report = await prisma.report.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReportUpdateArgs>(args: SelectSubset<T, ReportUpdateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reports.
     * @param {ReportDeleteManyArgs} args - Arguments to filter Reports to delete.
     * @example
     * // Delete a few Reports
     * const { count } = await prisma.report.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReportDeleteManyArgs>(args?: SelectSubset<T, ReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReportUpdateManyArgs>(args: SelectSubset<T, ReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports and returns the data updated in the database.
     * @param {ReportUpdateManyAndReturnArgs} args - Arguments to update many Reports.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ReportUpdateManyAndReturnArgs>(args: SelectSubset<T, ReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Report.
     * @param {ReportUpsertArgs} args - Arguments to update or create a Report.
     * @example
     * // Update or create a Report
     * const report = await prisma.report.upsert({
     *   create: {
     *     // ... data to create a Report
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Report we want to update
     *   }
     * })
     */
    upsert<T extends ReportUpsertArgs>(args: SelectSubset<T, ReportUpsertArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportCountArgs} args - Arguments to filter Reports to count.
     * @example
     * // Count the number of Reports
     * const count = await prisma.report.count({
     *   where: {
     *     // ... the filter for the Reports we want to count
     *   }
     * })
    **/
    count<T extends ReportCountArgs>(
      args?: Subset<T, ReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReportAggregateArgs>(args: Subset<T, ReportAggregateArgs>): Prisma.PrismaPromise<GetReportAggregateType<T>>

    /**
     * Group by Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReportGroupByArgs['orderBy'] }
        : { orderBy?: ReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Report model
   */
  readonly fields: ReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Report.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Report model
   */
  interface ReportFieldRefs {
    readonly id: FieldRef<"Report", 'String'>
    readonly scrapingSessionId: FieldRef<"Report", 'String'>
    readonly format: FieldRef<"Report", 'ReportFormat'>
    readonly fileUrl: FieldRef<"Report", 'String'>
    readonly fileName: FieldRef<"Report", 'String'>
    readonly fileSize: FieldRef<"Report", 'Int'>
    readonly summary: FieldRef<"Report", 'Json'>
    readonly generatedAt: FieldRef<"Report", 'DateTime'>
    readonly expiresAt: FieldRef<"Report", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Report findUnique
   */
  export type ReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findUniqueOrThrow
   */
  export type ReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findFirst
   */
  export type ReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findFirstOrThrow
   */
  export type ReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findMany
   */
  export type ReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report create
   */
  export type ReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data needed to create a Report.
     */
    data: XOR<ReportCreateInput, ReportUncheckedCreateInput>
  }

  /**
   * Report createMany
   */
  export type ReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Report createManyAndReturn
   */
  export type ReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Report update
   */
  export type ReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data needed to update a Report.
     */
    data: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
    /**
     * Choose, which Report to update.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report updateMany
   */
  export type ReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Report updateManyAndReturn
   */
  export type ReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Report upsert
   */
  export type ReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The filter to search for the Report to update in case it exists.
     */
    where: ReportWhereUniqueInput
    /**
     * In case the Report found by the `where` argument doesn't exist, create a new Report with this data.
     */
    create: XOR<ReportCreateInput, ReportUncheckedCreateInput>
    /**
     * In case the Report was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
  }

  /**
   * Report delete
   */
  export type ReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Filter which Report to delete.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report deleteMany
   */
  export type ReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to delete
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to delete.
     */
    limit?: number
  }

  /**
   * Report without action
   */
  export type ReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
  }


  /**
   * Model ActivityLog
   */

  export type AggregateActivityLog = {
    _count: ActivityLogCountAggregateOutputType | null
    _min: ActivityLogMinAggregateOutputType | null
    _max: ActivityLogMaxAggregateOutputType | null
  }

  export type ActivityLogMinAggregateOutputType = {
    id: string | null
    userId: string | null
    sessionId: string | null
    action: string | null
    resource: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type ActivityLogMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    sessionId: string | null
    action: string | null
    resource: string | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type ActivityLogCountAggregateOutputType = {
    id: number
    userId: number
    sessionId: number
    action: number
    resource: number
    details: number
    ipAddress: number
    userAgent: number
    createdAt: number
    _all: number
  }


  export type ActivityLogMinAggregateInputType = {
    id?: true
    userId?: true
    sessionId?: true
    action?: true
    resource?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type ActivityLogMaxAggregateInputType = {
    id?: true
    userId?: true
    sessionId?: true
    action?: true
    resource?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type ActivityLogCountAggregateInputType = {
    id?: true
    userId?: true
    sessionId?: true
    action?: true
    resource?: true
    details?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
    _all?: true
  }

  export type ActivityLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivityLog to aggregate.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ActivityLogs
    **/
    _count?: true | ActivityLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ActivityLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ActivityLogMaxAggregateInputType
  }

  export type GetActivityLogAggregateType<T extends ActivityLogAggregateArgs> = {
        [P in keyof T & keyof AggregateActivityLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateActivityLog[P]>
      : GetScalarType<T[P], AggregateActivityLog[P]>
  }




  export type ActivityLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ActivityLogWhereInput
    orderBy?: ActivityLogOrderByWithAggregationInput | ActivityLogOrderByWithAggregationInput[]
    by: ActivityLogScalarFieldEnum[] | ActivityLogScalarFieldEnum
    having?: ActivityLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ActivityLogCountAggregateInputType | true
    _min?: ActivityLogMinAggregateInputType
    _max?: ActivityLogMaxAggregateInputType
  }

  export type ActivityLogGroupByOutputType = {
    id: string
    userId: string | null
    sessionId: string | null
    action: string
    resource: string | null
    details: JsonValue | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date
    _count: ActivityLogCountAggregateOutputType | null
    _min: ActivityLogMinAggregateOutputType | null
    _max: ActivityLogMaxAggregateOutputType | null
  }

  type GetActivityLogGroupByPayload<T extends ActivityLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ActivityLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ActivityLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ActivityLogGroupByOutputType[P]>
            : GetScalarType<T[P], ActivityLogGroupByOutputType[P]>
        }
      >
    >


  export type ActivityLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    action?: boolean
    resource?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    action?: boolean
    resource?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    action?: boolean
    resource?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["activityLog"]>

  export type ActivityLogSelectScalar = {
    id?: boolean
    userId?: boolean
    sessionId?: boolean
    action?: boolean
    resource?: boolean
    details?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }

  export type ActivityLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "sessionId" | "action" | "resource" | "details" | "ipAddress" | "userAgent" | "createdAt", ExtArgs["result"]["activityLog"]>

  export type $ActivityLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ActivityLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      sessionId: string | null
      action: string
      resource: string | null
      details: Prisma.JsonValue | null
      ipAddress: string | null
      userAgent: string | null
      createdAt: Date
    }, ExtArgs["result"]["activityLog"]>
    composites: {}
  }

  type ActivityLogGetPayload<S extends boolean | null | undefined | ActivityLogDefaultArgs> = $Result.GetResult<Prisma.$ActivityLogPayload, S>

  type ActivityLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ActivityLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ActivityLogCountAggregateInputType | true
    }

  export interface ActivityLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ActivityLog'], meta: { name: 'ActivityLog' } }
    /**
     * Find zero or one ActivityLog that matches the filter.
     * @param {ActivityLogFindUniqueArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ActivityLogFindUniqueArgs>(args: SelectSubset<T, ActivityLogFindUniqueArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ActivityLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ActivityLogFindUniqueOrThrowArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ActivityLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ActivityLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ActivityLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindFirstArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ActivityLogFindFirstArgs>(args?: SelectSubset<T, ActivityLogFindFirstArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ActivityLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindFirstOrThrowArgs} args - Arguments to find a ActivityLog
     * @example
     * // Get one ActivityLog
     * const activityLog = await prisma.activityLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ActivityLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ActivityLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ActivityLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ActivityLogs
     * const activityLogs = await prisma.activityLog.findMany()
     * 
     * // Get first 10 ActivityLogs
     * const activityLogs = await prisma.activityLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ActivityLogFindManyArgs>(args?: SelectSubset<T, ActivityLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ActivityLog.
     * @param {ActivityLogCreateArgs} args - Arguments to create a ActivityLog.
     * @example
     * // Create one ActivityLog
     * const ActivityLog = await prisma.activityLog.create({
     *   data: {
     *     // ... data to create a ActivityLog
     *   }
     * })
     * 
     */
    create<T extends ActivityLogCreateArgs>(args: SelectSubset<T, ActivityLogCreateArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ActivityLogs.
     * @param {ActivityLogCreateManyArgs} args - Arguments to create many ActivityLogs.
     * @example
     * // Create many ActivityLogs
     * const activityLog = await prisma.activityLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ActivityLogCreateManyArgs>(args?: SelectSubset<T, ActivityLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ActivityLogs and returns the data saved in the database.
     * @param {ActivityLogCreateManyAndReturnArgs} args - Arguments to create many ActivityLogs.
     * @example
     * // Create many ActivityLogs
     * const activityLog = await prisma.activityLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ActivityLogs and only return the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ActivityLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ActivityLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ActivityLog.
     * @param {ActivityLogDeleteArgs} args - Arguments to delete one ActivityLog.
     * @example
     * // Delete one ActivityLog
     * const ActivityLog = await prisma.activityLog.delete({
     *   where: {
     *     // ... filter to delete one ActivityLog
     *   }
     * })
     * 
     */
    delete<T extends ActivityLogDeleteArgs>(args: SelectSubset<T, ActivityLogDeleteArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ActivityLog.
     * @param {ActivityLogUpdateArgs} args - Arguments to update one ActivityLog.
     * @example
     * // Update one ActivityLog
     * const activityLog = await prisma.activityLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ActivityLogUpdateArgs>(args: SelectSubset<T, ActivityLogUpdateArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ActivityLogs.
     * @param {ActivityLogDeleteManyArgs} args - Arguments to filter ActivityLogs to delete.
     * @example
     * // Delete a few ActivityLogs
     * const { count } = await prisma.activityLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ActivityLogDeleteManyArgs>(args?: SelectSubset<T, ActivityLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivityLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ActivityLogs
     * const activityLog = await prisma.activityLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ActivityLogUpdateManyArgs>(args: SelectSubset<T, ActivityLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivityLogs and returns the data updated in the database.
     * @param {ActivityLogUpdateManyAndReturnArgs} args - Arguments to update many ActivityLogs.
     * @example
     * // Update many ActivityLogs
     * const activityLog = await prisma.activityLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ActivityLogs and only return the `id`
     * const activityLogWithIdOnly = await prisma.activityLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ActivityLogUpdateManyAndReturnArgs>(args: SelectSubset<T, ActivityLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ActivityLog.
     * @param {ActivityLogUpsertArgs} args - Arguments to update or create a ActivityLog.
     * @example
     * // Update or create a ActivityLog
     * const activityLog = await prisma.activityLog.upsert({
     *   create: {
     *     // ... data to create a ActivityLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ActivityLog we want to update
     *   }
     * })
     */
    upsert<T extends ActivityLogUpsertArgs>(args: SelectSubset<T, ActivityLogUpsertArgs<ExtArgs>>): Prisma__ActivityLogClient<$Result.GetResult<Prisma.$ActivityLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ActivityLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogCountArgs} args - Arguments to filter ActivityLogs to count.
     * @example
     * // Count the number of ActivityLogs
     * const count = await prisma.activityLog.count({
     *   where: {
     *     // ... the filter for the ActivityLogs we want to count
     *   }
     * })
    **/
    count<T extends ActivityLogCountArgs>(
      args?: Subset<T, ActivityLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ActivityLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ActivityLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ActivityLogAggregateArgs>(args: Subset<T, ActivityLogAggregateArgs>): Prisma.PrismaPromise<GetActivityLogAggregateType<T>>

    /**
     * Group by ActivityLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivityLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ActivityLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ActivityLogGroupByArgs['orderBy'] }
        : { orderBy?: ActivityLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ActivityLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivityLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ActivityLog model
   */
  readonly fields: ActivityLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ActivityLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ActivityLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ActivityLog model
   */
  interface ActivityLogFieldRefs {
    readonly id: FieldRef<"ActivityLog", 'String'>
    readonly userId: FieldRef<"ActivityLog", 'String'>
    readonly sessionId: FieldRef<"ActivityLog", 'String'>
    readonly action: FieldRef<"ActivityLog", 'String'>
    readonly resource: FieldRef<"ActivityLog", 'String'>
    readonly details: FieldRef<"ActivityLog", 'Json'>
    readonly ipAddress: FieldRef<"ActivityLog", 'String'>
    readonly userAgent: FieldRef<"ActivityLog", 'String'>
    readonly createdAt: FieldRef<"ActivityLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ActivityLog findUnique
   */
  export type ActivityLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog findUniqueOrThrow
   */
  export type ActivityLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog findFirst
   */
  export type ActivityLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivityLogs.
     */
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog findFirstOrThrow
   */
  export type ActivityLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLog to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivityLogs.
     */
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog findMany
   */
  export type ActivityLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter, which ActivityLogs to fetch.
     */
    where?: ActivityLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivityLogs to fetch.
     */
    orderBy?: ActivityLogOrderByWithRelationInput | ActivityLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ActivityLogs.
     */
    cursor?: ActivityLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivityLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivityLogs.
     */
    skip?: number
    distinct?: ActivityLogScalarFieldEnum | ActivityLogScalarFieldEnum[]
  }

  /**
   * ActivityLog create
   */
  export type ActivityLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data needed to create a ActivityLog.
     */
    data: XOR<ActivityLogCreateInput, ActivityLogUncheckedCreateInput>
  }

  /**
   * ActivityLog createMany
   */
  export type ActivityLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ActivityLogs.
     */
    data: ActivityLogCreateManyInput | ActivityLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ActivityLog createManyAndReturn
   */
  export type ActivityLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data used to create many ActivityLogs.
     */
    data: ActivityLogCreateManyInput | ActivityLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ActivityLog update
   */
  export type ActivityLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data needed to update a ActivityLog.
     */
    data: XOR<ActivityLogUpdateInput, ActivityLogUncheckedUpdateInput>
    /**
     * Choose, which ActivityLog to update.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog updateMany
   */
  export type ActivityLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ActivityLogs.
     */
    data: XOR<ActivityLogUpdateManyMutationInput, ActivityLogUncheckedUpdateManyInput>
    /**
     * Filter which ActivityLogs to update
     */
    where?: ActivityLogWhereInput
    /**
     * Limit how many ActivityLogs to update.
     */
    limit?: number
  }

  /**
   * ActivityLog updateManyAndReturn
   */
  export type ActivityLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The data used to update ActivityLogs.
     */
    data: XOR<ActivityLogUpdateManyMutationInput, ActivityLogUncheckedUpdateManyInput>
    /**
     * Filter which ActivityLogs to update
     */
    where?: ActivityLogWhereInput
    /**
     * Limit how many ActivityLogs to update.
     */
    limit?: number
  }

  /**
   * ActivityLog upsert
   */
  export type ActivityLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * The filter to search for the ActivityLog to update in case it exists.
     */
    where: ActivityLogWhereUniqueInput
    /**
     * In case the ActivityLog found by the `where` argument doesn't exist, create a new ActivityLog with this data.
     */
    create: XOR<ActivityLogCreateInput, ActivityLogUncheckedCreateInput>
    /**
     * In case the ActivityLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ActivityLogUpdateInput, ActivityLogUncheckedUpdateInput>
  }

  /**
   * ActivityLog delete
   */
  export type ActivityLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
    /**
     * Filter which ActivityLog to delete.
     */
    where: ActivityLogWhereUniqueInput
  }

  /**
   * ActivityLog deleteMany
   */
  export type ActivityLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivityLogs to delete
     */
    where?: ActivityLogWhereInput
    /**
     * Limit how many ActivityLogs to delete.
     */
    limit?: number
  }

  /**
   * ActivityLog without action
   */
  export type ActivityLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivityLog
     */
    select?: ActivityLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivityLog
     */
    omit?: ActivityLogOmit<ExtArgs> | null
  }


  /**
   * Model WebhookConfig
   */

  export type AggregateWebhookConfig = {
    _count: WebhookConfigCountAggregateOutputType | null
    _min: WebhookConfigMinAggregateOutputType | null
    _max: WebhookConfigMaxAggregateOutputType | null
  }

  export type WebhookConfigMinAggregateOutputType = {
    id: string | null
    userId: string | null
    url: string | null
    secret: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WebhookConfigMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    url: string | null
    secret: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WebhookConfigCountAggregateOutputType = {
    id: number
    userId: number
    url: number
    events: number
    secret: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WebhookConfigMinAggregateInputType = {
    id?: true
    userId?: true
    url?: true
    secret?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WebhookConfigMaxAggregateInputType = {
    id?: true
    userId?: true
    url?: true
    secret?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WebhookConfigCountAggregateInputType = {
    id?: true
    userId?: true
    url?: true
    events?: true
    secret?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WebhookConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookConfig to aggregate.
     */
    where?: WebhookConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookConfigs to fetch.
     */
    orderBy?: WebhookConfigOrderByWithRelationInput | WebhookConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WebhookConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WebhookConfigs
    **/
    _count?: true | WebhookConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WebhookConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WebhookConfigMaxAggregateInputType
  }

  export type GetWebhookConfigAggregateType<T extends WebhookConfigAggregateArgs> = {
        [P in keyof T & keyof AggregateWebhookConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWebhookConfig[P]>
      : GetScalarType<T[P], AggregateWebhookConfig[P]>
  }




  export type WebhookConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookConfigWhereInput
    orderBy?: WebhookConfigOrderByWithAggregationInput | WebhookConfigOrderByWithAggregationInput[]
    by: WebhookConfigScalarFieldEnum[] | WebhookConfigScalarFieldEnum
    having?: WebhookConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WebhookConfigCountAggregateInputType | true
    _min?: WebhookConfigMinAggregateInputType
    _max?: WebhookConfigMaxAggregateInputType
  }

  export type WebhookConfigGroupByOutputType = {
    id: string
    userId: string
    url: string
    events: string[]
    secret: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: WebhookConfigCountAggregateOutputType | null
    _min: WebhookConfigMinAggregateOutputType | null
    _max: WebhookConfigMaxAggregateOutputType | null
  }

  type GetWebhookConfigGroupByPayload<T extends WebhookConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WebhookConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WebhookConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WebhookConfigGroupByOutputType[P]>
            : GetScalarType<T[P], WebhookConfigGroupByOutputType[P]>
        }
      >
    >


  export type WebhookConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    url?: boolean
    events?: boolean
    secret?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["webhookConfig"]>

  export type WebhookConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    url?: boolean
    events?: boolean
    secret?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["webhookConfig"]>

  export type WebhookConfigSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    url?: boolean
    events?: boolean
    secret?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["webhookConfig"]>

  export type WebhookConfigSelectScalar = {
    id?: boolean
    userId?: boolean
    url?: boolean
    events?: boolean
    secret?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WebhookConfigOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "url" | "events" | "secret" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["webhookConfig"]>

  export type $WebhookConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WebhookConfig"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      url: string
      events: string[]
      secret: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["webhookConfig"]>
    composites: {}
  }

  type WebhookConfigGetPayload<S extends boolean | null | undefined | WebhookConfigDefaultArgs> = $Result.GetResult<Prisma.$WebhookConfigPayload, S>

  type WebhookConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WebhookConfigFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WebhookConfigCountAggregateInputType | true
    }

  export interface WebhookConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WebhookConfig'], meta: { name: 'WebhookConfig' } }
    /**
     * Find zero or one WebhookConfig that matches the filter.
     * @param {WebhookConfigFindUniqueArgs} args - Arguments to find a WebhookConfig
     * @example
     * // Get one WebhookConfig
     * const webhookConfig = await prisma.webhookConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WebhookConfigFindUniqueArgs>(args: SelectSubset<T, WebhookConfigFindUniqueArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WebhookConfig that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WebhookConfigFindUniqueOrThrowArgs} args - Arguments to find a WebhookConfig
     * @example
     * // Get one WebhookConfig
     * const webhookConfig = await prisma.webhookConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WebhookConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, WebhookConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigFindFirstArgs} args - Arguments to find a WebhookConfig
     * @example
     * // Get one WebhookConfig
     * const webhookConfig = await prisma.webhookConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WebhookConfigFindFirstArgs>(args?: SelectSubset<T, WebhookConfigFindFirstArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigFindFirstOrThrowArgs} args - Arguments to find a WebhookConfig
     * @example
     * // Get one WebhookConfig
     * const webhookConfig = await prisma.webhookConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WebhookConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, WebhookConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WebhookConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WebhookConfigs
     * const webhookConfigs = await prisma.webhookConfig.findMany()
     * 
     * // Get first 10 WebhookConfigs
     * const webhookConfigs = await prisma.webhookConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const webhookConfigWithIdOnly = await prisma.webhookConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WebhookConfigFindManyArgs>(args?: SelectSubset<T, WebhookConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WebhookConfig.
     * @param {WebhookConfigCreateArgs} args - Arguments to create a WebhookConfig.
     * @example
     * // Create one WebhookConfig
     * const WebhookConfig = await prisma.webhookConfig.create({
     *   data: {
     *     // ... data to create a WebhookConfig
     *   }
     * })
     * 
     */
    create<T extends WebhookConfigCreateArgs>(args: SelectSubset<T, WebhookConfigCreateArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WebhookConfigs.
     * @param {WebhookConfigCreateManyArgs} args - Arguments to create many WebhookConfigs.
     * @example
     * // Create many WebhookConfigs
     * const webhookConfig = await prisma.webhookConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WebhookConfigCreateManyArgs>(args?: SelectSubset<T, WebhookConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WebhookConfigs and returns the data saved in the database.
     * @param {WebhookConfigCreateManyAndReturnArgs} args - Arguments to create many WebhookConfigs.
     * @example
     * // Create many WebhookConfigs
     * const webhookConfig = await prisma.webhookConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WebhookConfigs and only return the `id`
     * const webhookConfigWithIdOnly = await prisma.webhookConfig.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WebhookConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, WebhookConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WebhookConfig.
     * @param {WebhookConfigDeleteArgs} args - Arguments to delete one WebhookConfig.
     * @example
     * // Delete one WebhookConfig
     * const WebhookConfig = await prisma.webhookConfig.delete({
     *   where: {
     *     // ... filter to delete one WebhookConfig
     *   }
     * })
     * 
     */
    delete<T extends WebhookConfigDeleteArgs>(args: SelectSubset<T, WebhookConfigDeleteArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WebhookConfig.
     * @param {WebhookConfigUpdateArgs} args - Arguments to update one WebhookConfig.
     * @example
     * // Update one WebhookConfig
     * const webhookConfig = await prisma.webhookConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WebhookConfigUpdateArgs>(args: SelectSubset<T, WebhookConfigUpdateArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WebhookConfigs.
     * @param {WebhookConfigDeleteManyArgs} args - Arguments to filter WebhookConfigs to delete.
     * @example
     * // Delete a few WebhookConfigs
     * const { count } = await prisma.webhookConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WebhookConfigDeleteManyArgs>(args?: SelectSubset<T, WebhookConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WebhookConfigs
     * const webhookConfig = await prisma.webhookConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WebhookConfigUpdateManyArgs>(args: SelectSubset<T, WebhookConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookConfigs and returns the data updated in the database.
     * @param {WebhookConfigUpdateManyAndReturnArgs} args - Arguments to update many WebhookConfigs.
     * @example
     * // Update many WebhookConfigs
     * const webhookConfig = await prisma.webhookConfig.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WebhookConfigs and only return the `id`
     * const webhookConfigWithIdOnly = await prisma.webhookConfig.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WebhookConfigUpdateManyAndReturnArgs>(args: SelectSubset<T, WebhookConfigUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WebhookConfig.
     * @param {WebhookConfigUpsertArgs} args - Arguments to update or create a WebhookConfig.
     * @example
     * // Update or create a WebhookConfig
     * const webhookConfig = await prisma.webhookConfig.upsert({
     *   create: {
     *     // ... data to create a WebhookConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WebhookConfig we want to update
     *   }
     * })
     */
    upsert<T extends WebhookConfigUpsertArgs>(args: SelectSubset<T, WebhookConfigUpsertArgs<ExtArgs>>): Prisma__WebhookConfigClient<$Result.GetResult<Prisma.$WebhookConfigPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WebhookConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigCountArgs} args - Arguments to filter WebhookConfigs to count.
     * @example
     * // Count the number of WebhookConfigs
     * const count = await prisma.webhookConfig.count({
     *   where: {
     *     // ... the filter for the WebhookConfigs we want to count
     *   }
     * })
    **/
    count<T extends WebhookConfigCountArgs>(
      args?: Subset<T, WebhookConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WebhookConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WebhookConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WebhookConfigAggregateArgs>(args: Subset<T, WebhookConfigAggregateArgs>): Prisma.PrismaPromise<GetWebhookConfigAggregateType<T>>

    /**
     * Group by WebhookConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WebhookConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WebhookConfigGroupByArgs['orderBy'] }
        : { orderBy?: WebhookConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WebhookConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWebhookConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WebhookConfig model
   */
  readonly fields: WebhookConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WebhookConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WebhookConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WebhookConfig model
   */
  interface WebhookConfigFieldRefs {
    readonly id: FieldRef<"WebhookConfig", 'String'>
    readonly userId: FieldRef<"WebhookConfig", 'String'>
    readonly url: FieldRef<"WebhookConfig", 'String'>
    readonly events: FieldRef<"WebhookConfig", 'String[]'>
    readonly secret: FieldRef<"WebhookConfig", 'String'>
    readonly isActive: FieldRef<"WebhookConfig", 'Boolean'>
    readonly createdAt: FieldRef<"WebhookConfig", 'DateTime'>
    readonly updatedAt: FieldRef<"WebhookConfig", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WebhookConfig findUnique
   */
  export type WebhookConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * Filter, which WebhookConfig to fetch.
     */
    where: WebhookConfigWhereUniqueInput
  }

  /**
   * WebhookConfig findUniqueOrThrow
   */
  export type WebhookConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * Filter, which WebhookConfig to fetch.
     */
    where: WebhookConfigWhereUniqueInput
  }

  /**
   * WebhookConfig findFirst
   */
  export type WebhookConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * Filter, which WebhookConfig to fetch.
     */
    where?: WebhookConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookConfigs to fetch.
     */
    orderBy?: WebhookConfigOrderByWithRelationInput | WebhookConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookConfigs.
     */
    cursor?: WebhookConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookConfigs.
     */
    distinct?: WebhookConfigScalarFieldEnum | WebhookConfigScalarFieldEnum[]
  }

  /**
   * WebhookConfig findFirstOrThrow
   */
  export type WebhookConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * Filter, which WebhookConfig to fetch.
     */
    where?: WebhookConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookConfigs to fetch.
     */
    orderBy?: WebhookConfigOrderByWithRelationInput | WebhookConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookConfigs.
     */
    cursor?: WebhookConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookConfigs.
     */
    distinct?: WebhookConfigScalarFieldEnum | WebhookConfigScalarFieldEnum[]
  }

  /**
   * WebhookConfig findMany
   */
  export type WebhookConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * Filter, which WebhookConfigs to fetch.
     */
    where?: WebhookConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookConfigs to fetch.
     */
    orderBy?: WebhookConfigOrderByWithRelationInput | WebhookConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WebhookConfigs.
     */
    cursor?: WebhookConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookConfigs.
     */
    skip?: number
    distinct?: WebhookConfigScalarFieldEnum | WebhookConfigScalarFieldEnum[]
  }

  /**
   * WebhookConfig create
   */
  export type WebhookConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * The data needed to create a WebhookConfig.
     */
    data: XOR<WebhookConfigCreateInput, WebhookConfigUncheckedCreateInput>
  }

  /**
   * WebhookConfig createMany
   */
  export type WebhookConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WebhookConfigs.
     */
    data: WebhookConfigCreateManyInput | WebhookConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookConfig createManyAndReturn
   */
  export type WebhookConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * The data used to create many WebhookConfigs.
     */
    data: WebhookConfigCreateManyInput | WebhookConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookConfig update
   */
  export type WebhookConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * The data needed to update a WebhookConfig.
     */
    data: XOR<WebhookConfigUpdateInput, WebhookConfigUncheckedUpdateInput>
    /**
     * Choose, which WebhookConfig to update.
     */
    where: WebhookConfigWhereUniqueInput
  }

  /**
   * WebhookConfig updateMany
   */
  export type WebhookConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WebhookConfigs.
     */
    data: XOR<WebhookConfigUpdateManyMutationInput, WebhookConfigUncheckedUpdateManyInput>
    /**
     * Filter which WebhookConfigs to update
     */
    where?: WebhookConfigWhereInput
    /**
     * Limit how many WebhookConfigs to update.
     */
    limit?: number
  }

  /**
   * WebhookConfig updateManyAndReturn
   */
  export type WebhookConfigUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * The data used to update WebhookConfigs.
     */
    data: XOR<WebhookConfigUpdateManyMutationInput, WebhookConfigUncheckedUpdateManyInput>
    /**
     * Filter which WebhookConfigs to update
     */
    where?: WebhookConfigWhereInput
    /**
     * Limit how many WebhookConfigs to update.
     */
    limit?: number
  }

  /**
   * WebhookConfig upsert
   */
  export type WebhookConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * The filter to search for the WebhookConfig to update in case it exists.
     */
    where: WebhookConfigWhereUniqueInput
    /**
     * In case the WebhookConfig found by the `where` argument doesn't exist, create a new WebhookConfig with this data.
     */
    create: XOR<WebhookConfigCreateInput, WebhookConfigUncheckedCreateInput>
    /**
     * In case the WebhookConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WebhookConfigUpdateInput, WebhookConfigUncheckedUpdateInput>
  }

  /**
   * WebhookConfig delete
   */
  export type WebhookConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
    /**
     * Filter which WebhookConfig to delete.
     */
    where: WebhookConfigWhereUniqueInput
  }

  /**
   * WebhookConfig deleteMany
   */
  export type WebhookConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookConfigs to delete
     */
    where?: WebhookConfigWhereInput
    /**
     * Limit how many WebhookConfigs to delete.
     */
    limit?: number
  }

  /**
   * WebhookConfig without action
   */
  export type WebhookConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookConfig
     */
    select?: WebhookConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookConfig
     */
    omit?: WebhookConfigOmit<ExtArgs> | null
  }


  /**
   * Model WebhookEvent
   */

  export type AggregateWebhookEvent = {
    _count: WebhookEventCountAggregateOutputType | null
    _avg: WebhookEventAvgAggregateOutputType | null
    _sum: WebhookEventSumAggregateOutputType | null
    _min: WebhookEventMinAggregateOutputType | null
    _max: WebhookEventMaxAggregateOutputType | null
  }

  export type WebhookEventAvgAggregateOutputType = {
    attempts: number | null
    statusCode: number | null
  }

  export type WebhookEventSumAggregateOutputType = {
    attempts: number | null
    statusCode: number | null
  }

  export type WebhookEventMinAggregateOutputType = {
    id: string | null
    webhookId: string | null
    event: string | null
    signature: string | null
    attempts: number | null
    lastAttempt: Date | null
    delivered: boolean | null
    response: string | null
    statusCode: number | null
    createdAt: Date | null
  }

  export type WebhookEventMaxAggregateOutputType = {
    id: string | null
    webhookId: string | null
    event: string | null
    signature: string | null
    attempts: number | null
    lastAttempt: Date | null
    delivered: boolean | null
    response: string | null
    statusCode: number | null
    createdAt: Date | null
  }

  export type WebhookEventCountAggregateOutputType = {
    id: number
    webhookId: number
    event: number
    payload: number
    signature: number
    attempts: number
    lastAttempt: number
    delivered: number
    response: number
    statusCode: number
    createdAt: number
    _all: number
  }


  export type WebhookEventAvgAggregateInputType = {
    attempts?: true
    statusCode?: true
  }

  export type WebhookEventSumAggregateInputType = {
    attempts?: true
    statusCode?: true
  }

  export type WebhookEventMinAggregateInputType = {
    id?: true
    webhookId?: true
    event?: true
    signature?: true
    attempts?: true
    lastAttempt?: true
    delivered?: true
    response?: true
    statusCode?: true
    createdAt?: true
  }

  export type WebhookEventMaxAggregateInputType = {
    id?: true
    webhookId?: true
    event?: true
    signature?: true
    attempts?: true
    lastAttempt?: true
    delivered?: true
    response?: true
    statusCode?: true
    createdAt?: true
  }

  export type WebhookEventCountAggregateInputType = {
    id?: true
    webhookId?: true
    event?: true
    payload?: true
    signature?: true
    attempts?: true
    lastAttempt?: true
    delivered?: true
    response?: true
    statusCode?: true
    createdAt?: true
    _all?: true
  }

  export type WebhookEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookEvent to aggregate.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WebhookEvents
    **/
    _count?: true | WebhookEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WebhookEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WebhookEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WebhookEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WebhookEventMaxAggregateInputType
  }

  export type GetWebhookEventAggregateType<T extends WebhookEventAggregateArgs> = {
        [P in keyof T & keyof AggregateWebhookEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWebhookEvent[P]>
      : GetScalarType<T[P], AggregateWebhookEvent[P]>
  }




  export type WebhookEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookEventWhereInput
    orderBy?: WebhookEventOrderByWithAggregationInput | WebhookEventOrderByWithAggregationInput[]
    by: WebhookEventScalarFieldEnum[] | WebhookEventScalarFieldEnum
    having?: WebhookEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WebhookEventCountAggregateInputType | true
    _avg?: WebhookEventAvgAggregateInputType
    _sum?: WebhookEventSumAggregateInputType
    _min?: WebhookEventMinAggregateInputType
    _max?: WebhookEventMaxAggregateInputType
  }

  export type WebhookEventGroupByOutputType = {
    id: string
    webhookId: string | null
    event: string
    payload: JsonValue
    signature: string | null
    attempts: number
    lastAttempt: Date | null
    delivered: boolean
    response: string | null
    statusCode: number | null
    createdAt: Date
    _count: WebhookEventCountAggregateOutputType | null
    _avg: WebhookEventAvgAggregateOutputType | null
    _sum: WebhookEventSumAggregateOutputType | null
    _min: WebhookEventMinAggregateOutputType | null
    _max: WebhookEventMaxAggregateOutputType | null
  }

  type GetWebhookEventGroupByPayload<T extends WebhookEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WebhookEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WebhookEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WebhookEventGroupByOutputType[P]>
            : GetScalarType<T[P], WebhookEventGroupByOutputType[P]>
        }
      >
    >


  export type WebhookEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    webhookId?: boolean
    event?: boolean
    payload?: boolean
    signature?: boolean
    attempts?: boolean
    lastAttempt?: boolean
    delivered?: boolean
    response?: boolean
    statusCode?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    webhookId?: boolean
    event?: boolean
    payload?: boolean
    signature?: boolean
    attempts?: boolean
    lastAttempt?: boolean
    delivered?: boolean
    response?: boolean
    statusCode?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    webhookId?: boolean
    event?: boolean
    payload?: boolean
    signature?: boolean
    attempts?: boolean
    lastAttempt?: boolean
    delivered?: boolean
    response?: boolean
    statusCode?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectScalar = {
    id?: boolean
    webhookId?: boolean
    event?: boolean
    payload?: boolean
    signature?: boolean
    attempts?: boolean
    lastAttempt?: boolean
    delivered?: boolean
    response?: boolean
    statusCode?: boolean
    createdAt?: boolean
  }

  export type WebhookEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "webhookId" | "event" | "payload" | "signature" | "attempts" | "lastAttempt" | "delivered" | "response" | "statusCode" | "createdAt", ExtArgs["result"]["webhookEvent"]>

  export type $WebhookEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WebhookEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      webhookId: string | null
      event: string
      payload: Prisma.JsonValue
      signature: string | null
      attempts: number
      lastAttempt: Date | null
      delivered: boolean
      response: string | null
      statusCode: number | null
      createdAt: Date
    }, ExtArgs["result"]["webhookEvent"]>
    composites: {}
  }

  type WebhookEventGetPayload<S extends boolean | null | undefined | WebhookEventDefaultArgs> = $Result.GetResult<Prisma.$WebhookEventPayload, S>

  type WebhookEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WebhookEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WebhookEventCountAggregateInputType | true
    }

  export interface WebhookEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WebhookEvent'], meta: { name: 'WebhookEvent' } }
    /**
     * Find zero or one WebhookEvent that matches the filter.
     * @param {WebhookEventFindUniqueArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WebhookEventFindUniqueArgs>(args: SelectSubset<T, WebhookEventFindUniqueArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WebhookEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WebhookEventFindUniqueOrThrowArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WebhookEventFindUniqueOrThrowArgs>(args: SelectSubset<T, WebhookEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindFirstArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WebhookEventFindFirstArgs>(args?: SelectSubset<T, WebhookEventFindFirstArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindFirstOrThrowArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WebhookEventFindFirstOrThrowArgs>(args?: SelectSubset<T, WebhookEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WebhookEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WebhookEvents
     * const webhookEvents = await prisma.webhookEvent.findMany()
     * 
     * // Get first 10 WebhookEvents
     * const webhookEvents = await prisma.webhookEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WebhookEventFindManyArgs>(args?: SelectSubset<T, WebhookEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WebhookEvent.
     * @param {WebhookEventCreateArgs} args - Arguments to create a WebhookEvent.
     * @example
     * // Create one WebhookEvent
     * const WebhookEvent = await prisma.webhookEvent.create({
     *   data: {
     *     // ... data to create a WebhookEvent
     *   }
     * })
     * 
     */
    create<T extends WebhookEventCreateArgs>(args: SelectSubset<T, WebhookEventCreateArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WebhookEvents.
     * @param {WebhookEventCreateManyArgs} args - Arguments to create many WebhookEvents.
     * @example
     * // Create many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WebhookEventCreateManyArgs>(args?: SelectSubset<T, WebhookEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WebhookEvents and returns the data saved in the database.
     * @param {WebhookEventCreateManyAndReturnArgs} args - Arguments to create many WebhookEvents.
     * @example
     * // Create many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WebhookEvents and only return the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WebhookEventCreateManyAndReturnArgs>(args?: SelectSubset<T, WebhookEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WebhookEvent.
     * @param {WebhookEventDeleteArgs} args - Arguments to delete one WebhookEvent.
     * @example
     * // Delete one WebhookEvent
     * const WebhookEvent = await prisma.webhookEvent.delete({
     *   where: {
     *     // ... filter to delete one WebhookEvent
     *   }
     * })
     * 
     */
    delete<T extends WebhookEventDeleteArgs>(args: SelectSubset<T, WebhookEventDeleteArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WebhookEvent.
     * @param {WebhookEventUpdateArgs} args - Arguments to update one WebhookEvent.
     * @example
     * // Update one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WebhookEventUpdateArgs>(args: SelectSubset<T, WebhookEventUpdateArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WebhookEvents.
     * @param {WebhookEventDeleteManyArgs} args - Arguments to filter WebhookEvents to delete.
     * @example
     * // Delete a few WebhookEvents
     * const { count } = await prisma.webhookEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WebhookEventDeleteManyArgs>(args?: SelectSubset<T, WebhookEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WebhookEventUpdateManyArgs>(args: SelectSubset<T, WebhookEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookEvents and returns the data updated in the database.
     * @param {WebhookEventUpdateManyAndReturnArgs} args - Arguments to update many WebhookEvents.
     * @example
     * // Update many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WebhookEvents and only return the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WebhookEventUpdateManyAndReturnArgs>(args: SelectSubset<T, WebhookEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WebhookEvent.
     * @param {WebhookEventUpsertArgs} args - Arguments to update or create a WebhookEvent.
     * @example
     * // Update or create a WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.upsert({
     *   create: {
     *     // ... data to create a WebhookEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WebhookEvent we want to update
     *   }
     * })
     */
    upsert<T extends WebhookEventUpsertArgs>(args: SelectSubset<T, WebhookEventUpsertArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventCountArgs} args - Arguments to filter WebhookEvents to count.
     * @example
     * // Count the number of WebhookEvents
     * const count = await prisma.webhookEvent.count({
     *   where: {
     *     // ... the filter for the WebhookEvents we want to count
     *   }
     * })
    **/
    count<T extends WebhookEventCountArgs>(
      args?: Subset<T, WebhookEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WebhookEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WebhookEventAggregateArgs>(args: Subset<T, WebhookEventAggregateArgs>): Prisma.PrismaPromise<GetWebhookEventAggregateType<T>>

    /**
     * Group by WebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WebhookEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WebhookEventGroupByArgs['orderBy'] }
        : { orderBy?: WebhookEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WebhookEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWebhookEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WebhookEvent model
   */
  readonly fields: WebhookEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WebhookEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WebhookEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WebhookEvent model
   */
  interface WebhookEventFieldRefs {
    readonly id: FieldRef<"WebhookEvent", 'String'>
    readonly webhookId: FieldRef<"WebhookEvent", 'String'>
    readonly event: FieldRef<"WebhookEvent", 'String'>
    readonly payload: FieldRef<"WebhookEvent", 'Json'>
    readonly signature: FieldRef<"WebhookEvent", 'String'>
    readonly attempts: FieldRef<"WebhookEvent", 'Int'>
    readonly lastAttempt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly delivered: FieldRef<"WebhookEvent", 'Boolean'>
    readonly response: FieldRef<"WebhookEvent", 'String'>
    readonly statusCode: FieldRef<"WebhookEvent", 'Int'>
    readonly createdAt: FieldRef<"WebhookEvent", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WebhookEvent findUnique
   */
  export type WebhookEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent findUniqueOrThrow
   */
  export type WebhookEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent findFirst
   */
  export type WebhookEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent findFirstOrThrow
   */
  export type WebhookEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent findMany
   */
  export type WebhookEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter, which WebhookEvents to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent create
   */
  export type WebhookEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data needed to create a WebhookEvent.
     */
    data: XOR<WebhookEventCreateInput, WebhookEventUncheckedCreateInput>
  }

  /**
   * WebhookEvent createMany
   */
  export type WebhookEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WebhookEvents.
     */
    data: WebhookEventCreateManyInput | WebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookEvent createManyAndReturn
   */
  export type WebhookEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data used to create many WebhookEvents.
     */
    data: WebhookEventCreateManyInput | WebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookEvent update
   */
  export type WebhookEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data needed to update a WebhookEvent.
     */
    data: XOR<WebhookEventUpdateInput, WebhookEventUncheckedUpdateInput>
    /**
     * Choose, which WebhookEvent to update.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent updateMany
   */
  export type WebhookEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WebhookEvents.
     */
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WebhookEvents to update
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to update.
     */
    limit?: number
  }

  /**
   * WebhookEvent updateManyAndReturn
   */
  export type WebhookEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data used to update WebhookEvents.
     */
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WebhookEvents to update
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to update.
     */
    limit?: number
  }

  /**
   * WebhookEvent upsert
   */
  export type WebhookEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The filter to search for the WebhookEvent to update in case it exists.
     */
    where: WebhookEventWhereUniqueInput
    /**
     * In case the WebhookEvent found by the `where` argument doesn't exist, create a new WebhookEvent with this data.
     */
    create: XOR<WebhookEventCreateInput, WebhookEventUncheckedCreateInput>
    /**
     * In case the WebhookEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WebhookEventUpdateInput, WebhookEventUncheckedUpdateInput>
  }

  /**
   * WebhookEvent delete
   */
  export type WebhookEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Filter which WebhookEvent to delete.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent deleteMany
   */
  export type WebhookEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookEvents to delete
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to delete.
     */
    limit?: number
  }

  /**
   * WebhookEvent without action
   */
  export type WebhookEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    name: 'name',
    role: 'role',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SessionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    token: 'token',
    refreshToken: 'refreshToken',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const BankScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    logoUrl: 'logoUrl',
    loginUrl: 'loginUrl',
    baseUrl: 'baseUrl',
    selectors: 'selectors',
    supportsBalance: 'supportsBalance',
    supportsTransactions: 'supportsTransactions',
    supportsMutation: 'supportsMutation',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BankScalarFieldEnum = (typeof BankScalarFieldEnum)[keyof typeof BankScalarFieldEnum]


  export const ScrapingSessionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    bankId: 'bankId',
    status: 'status',
    currentStep: 'currentStep',
    browserSessionId: 'browserSessionId',
    cookies: 'cookies',
    encryptedUsername: 'encryptedUsername',
    encryptedPassword: 'encryptedPassword',
    encryptedPin: 'encryptedPin',
    scrapingConfig: 'scrapingConfig',
    scrapedData: 'scrapedData',
    reportUrl: 'reportUrl',
    mutationData: 'mutationData',
    mutationResult: 'mutationResult',
    errorMessage: 'errorMessage',
    errorStep: 'errorStep',
    expiresAt: 'expiresAt',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ScrapingSessionScalarFieldEnum = (typeof ScrapingSessionScalarFieldEnum)[keyof typeof ScrapingSessionScalarFieldEnum]


  export const SessionStepScalarFieldEnum: {
    id: 'id',
    scrapingSessionId: 'scrapingSessionId',
    stepName: 'stepName',
    stepOrder: 'stepOrder',
    status: 'status',
    inputData: 'inputData',
    outputData: 'outputData',
    errorMessage: 'errorMessage',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt'
  };

  export type SessionStepScalarFieldEnum = (typeof SessionStepScalarFieldEnum)[keyof typeof SessionStepScalarFieldEnum]


  export const ScrapedTransactionScalarFieldEnum: {
    id: 'id',
    scrapingSessionId: 'scrapingSessionId',
    transactionDate: 'transactionDate',
    postingDate: 'postingDate',
    description: 'description',
    amount: 'amount',
    type: 'type',
    balance: 'balance',
    referenceNumber: 'referenceNumber',
    rawData: 'rawData',
    createdAt: 'createdAt'
  };

  export type ScrapedTransactionScalarFieldEnum = (typeof ScrapedTransactionScalarFieldEnum)[keyof typeof ScrapedTransactionScalarFieldEnum]


  export const ScrapedBalanceScalarFieldEnum: {
    id: 'id',
    scrapingSessionId: 'scrapingSessionId',
    accountNumber: 'accountNumber',
    accountName: 'accountName',
    balance: 'balance',
    availableBalance: 'availableBalance',
    currency: 'currency',
    scrapedAt: 'scrapedAt'
  };

  export type ScrapedBalanceScalarFieldEnum = (typeof ScrapedBalanceScalarFieldEnum)[keyof typeof ScrapedBalanceScalarFieldEnum]


  export const BankMutationScalarFieldEnum: {
    id: 'id',
    scrapingSessionId: 'scrapingSessionId',
    type: 'type',
    status: 'status',
    fromAccount: 'fromAccount',
    toAccount: 'toAccount',
    toBankCode: 'toBankCode',
    toAccountName: 'toAccountName',
    amount: 'amount',
    description: 'description',
    referenceNumber: 'referenceNumber',
    otpRequired: 'otpRequired',
    otpCode: 'otpCode',
    transactionId: 'transactionId',
    receiptUrl: 'receiptUrl',
    errorMessage: 'errorMessage',
    submittedAt: 'submittedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt'
  };

  export type BankMutationScalarFieldEnum = (typeof BankMutationScalarFieldEnum)[keyof typeof BankMutationScalarFieldEnum]


  export const ReportScalarFieldEnum: {
    id: 'id',
    scrapingSessionId: 'scrapingSessionId',
    format: 'format',
    fileUrl: 'fileUrl',
    fileName: 'fileName',
    fileSize: 'fileSize',
    summary: 'summary',
    generatedAt: 'generatedAt',
    expiresAt: 'expiresAt'
  };

  export type ReportScalarFieldEnum = (typeof ReportScalarFieldEnum)[keyof typeof ReportScalarFieldEnum]


  export const ActivityLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    sessionId: 'sessionId',
    action: 'action',
    resource: 'resource',
    details: 'details',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    createdAt: 'createdAt'
  };

  export type ActivityLogScalarFieldEnum = (typeof ActivityLogScalarFieldEnum)[keyof typeof ActivityLogScalarFieldEnum]


  export const WebhookConfigScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    url: 'url',
    events: 'events',
    secret: 'secret',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WebhookConfigScalarFieldEnum = (typeof WebhookConfigScalarFieldEnum)[keyof typeof WebhookConfigScalarFieldEnum]


  export const WebhookEventScalarFieldEnum: {
    id: 'id',
    webhookId: 'webhookId',
    event: 'event',
    payload: 'payload',
    signature: 'signature',
    attempts: 'attempts',
    lastAttempt: 'lastAttempt',
    delivered: 'delivered',
    response: 'response',
    statusCode: 'statusCode',
    createdAt: 'createdAt'
  };

  export type WebhookEventScalarFieldEnum = (typeof WebhookEventScalarFieldEnum)[keyof typeof WebhookEventScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'SessionStatus'
   */
  export type EnumSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SessionStatus'>
    


  /**
   * Reference to a field of type 'SessionStatus[]'
   */
  export type ListEnumSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SessionStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'StepStatus'
   */
  export type EnumStepStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StepStatus'>
    


  /**
   * Reference to a field of type 'StepStatus[]'
   */
  export type ListEnumStepStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StepStatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'MutationType'
   */
  export type EnumMutationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MutationType'>
    


  /**
   * Reference to a field of type 'MutationType[]'
   */
  export type ListEnumMutationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MutationType[]'>
    


  /**
   * Reference to a field of type 'MutationStatus'
   */
  export type EnumMutationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MutationStatus'>
    


  /**
   * Reference to a field of type 'MutationStatus[]'
   */
  export type ListEnumMutationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MutationStatus[]'>
    


  /**
   * Reference to a field of type 'ReportFormat'
   */
  export type EnumReportFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportFormat'>
    


  /**
   * Reference to a field of type 'ReportFormat[]'
   */
  export type ListEnumReportFormatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportFormat[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    isActive?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    sessions?: SessionListRelationFilter
    scrapingSessions?: ScrapingSessionListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrderInput | SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    sessions?: SessionOrderByRelationAggregateInput
    scrapingSessions?: ScrapingSessionOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    name?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    isActive?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    sessions?: SessionListRelationFilter
    scrapingSessions?: ScrapingSessionListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrderInput | SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    isActive?: BoolWithAggregatesFilter<"User"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    token?: StringFilter<"Session"> | string
    refreshToken?: StringNullableFilter<"Session"> | string | null
    ipAddress?: StringNullableFilter<"Session"> | string | null
    userAgent?: StringNullableFilter<"Session"> | string | null
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    refreshToken?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    token?: string
    refreshToken?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    userId?: StringFilter<"Session"> | string
    ipAddress?: StringNullableFilter<"Session"> | string | null
    userAgent?: StringNullableFilter<"Session"> | string | null
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "token" | "refreshToken">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    refreshToken?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: SessionCountOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    userId?: StringWithAggregatesFilter<"Session"> | string
    token?: StringWithAggregatesFilter<"Session"> | string
    refreshToken?: StringNullableWithAggregatesFilter<"Session"> | string | null
    ipAddress?: StringNullableWithAggregatesFilter<"Session"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"Session"> | string | null
    expiresAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Session"> | Date | string
  }

  export type BankWhereInput = {
    AND?: BankWhereInput | BankWhereInput[]
    OR?: BankWhereInput[]
    NOT?: BankWhereInput | BankWhereInput[]
    id?: StringFilter<"Bank"> | string
    code?: StringFilter<"Bank"> | string
    name?: StringFilter<"Bank"> | string
    logoUrl?: StringNullableFilter<"Bank"> | string | null
    loginUrl?: StringFilter<"Bank"> | string
    baseUrl?: StringFilter<"Bank"> | string
    selectors?: JsonFilter<"Bank">
    supportsBalance?: BoolFilter<"Bank"> | boolean
    supportsTransactions?: BoolFilter<"Bank"> | boolean
    supportsMutation?: BoolFilter<"Bank"> | boolean
    isActive?: BoolFilter<"Bank"> | boolean
    createdAt?: DateTimeFilter<"Bank"> | Date | string
    updatedAt?: DateTimeFilter<"Bank"> | Date | string
    scrapingSessions?: ScrapingSessionListRelationFilter
  }

  export type BankOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    logoUrl?: SortOrderInput | SortOrder
    loginUrl?: SortOrder
    baseUrl?: SortOrder
    selectors?: SortOrder
    supportsBalance?: SortOrder
    supportsTransactions?: SortOrder
    supportsMutation?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    scrapingSessions?: ScrapingSessionOrderByRelationAggregateInput
  }

  export type BankWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: BankWhereInput | BankWhereInput[]
    OR?: BankWhereInput[]
    NOT?: BankWhereInput | BankWhereInput[]
    name?: StringFilter<"Bank"> | string
    logoUrl?: StringNullableFilter<"Bank"> | string | null
    loginUrl?: StringFilter<"Bank"> | string
    baseUrl?: StringFilter<"Bank"> | string
    selectors?: JsonFilter<"Bank">
    supportsBalance?: BoolFilter<"Bank"> | boolean
    supportsTransactions?: BoolFilter<"Bank"> | boolean
    supportsMutation?: BoolFilter<"Bank"> | boolean
    isActive?: BoolFilter<"Bank"> | boolean
    createdAt?: DateTimeFilter<"Bank"> | Date | string
    updatedAt?: DateTimeFilter<"Bank"> | Date | string
    scrapingSessions?: ScrapingSessionListRelationFilter
  }, "id" | "code">

  export type BankOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    logoUrl?: SortOrderInput | SortOrder
    loginUrl?: SortOrder
    baseUrl?: SortOrder
    selectors?: SortOrder
    supportsBalance?: SortOrder
    supportsTransactions?: SortOrder
    supportsMutation?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BankCountOrderByAggregateInput
    _max?: BankMaxOrderByAggregateInput
    _min?: BankMinOrderByAggregateInput
  }

  export type BankScalarWhereWithAggregatesInput = {
    AND?: BankScalarWhereWithAggregatesInput | BankScalarWhereWithAggregatesInput[]
    OR?: BankScalarWhereWithAggregatesInput[]
    NOT?: BankScalarWhereWithAggregatesInput | BankScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Bank"> | string
    code?: StringWithAggregatesFilter<"Bank"> | string
    name?: StringWithAggregatesFilter<"Bank"> | string
    logoUrl?: StringNullableWithAggregatesFilter<"Bank"> | string | null
    loginUrl?: StringWithAggregatesFilter<"Bank"> | string
    baseUrl?: StringWithAggregatesFilter<"Bank"> | string
    selectors?: JsonWithAggregatesFilter<"Bank">
    supportsBalance?: BoolWithAggregatesFilter<"Bank"> | boolean
    supportsTransactions?: BoolWithAggregatesFilter<"Bank"> | boolean
    supportsMutation?: BoolWithAggregatesFilter<"Bank"> | boolean
    isActive?: BoolWithAggregatesFilter<"Bank"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Bank"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Bank"> | Date | string
  }

  export type ScrapingSessionWhereInput = {
    AND?: ScrapingSessionWhereInput | ScrapingSessionWhereInput[]
    OR?: ScrapingSessionWhereInput[]
    NOT?: ScrapingSessionWhereInput | ScrapingSessionWhereInput[]
    id?: StringFilter<"ScrapingSession"> | string
    userId?: StringFilter<"ScrapingSession"> | string
    bankId?: StringNullableFilter<"ScrapingSession"> | string | null
    status?: EnumSessionStatusFilter<"ScrapingSession"> | $Enums.SessionStatus
    currentStep?: StringNullableFilter<"ScrapingSession"> | string | null
    browserSessionId?: StringNullableFilter<"ScrapingSession"> | string | null
    cookies?: JsonNullableFilter<"ScrapingSession">
    encryptedUsername?: StringNullableFilter<"ScrapingSession"> | string | null
    encryptedPassword?: StringNullableFilter<"ScrapingSession"> | string | null
    encryptedPin?: StringNullableFilter<"ScrapingSession"> | string | null
    scrapingConfig?: JsonNullableFilter<"ScrapingSession">
    scrapedData?: JsonNullableFilter<"ScrapingSession">
    reportUrl?: StringNullableFilter<"ScrapingSession"> | string | null
    mutationData?: JsonNullableFilter<"ScrapingSession">
    mutationResult?: JsonNullableFilter<"ScrapingSession">
    errorMessage?: StringNullableFilter<"ScrapingSession"> | string | null
    errorStep?: StringNullableFilter<"ScrapingSession"> | string | null
    expiresAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    startedAt?: DateTimeNullableFilter<"ScrapingSession"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"ScrapingSession"> | Date | string | null
    createdAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    updatedAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    bank?: XOR<BankNullableScalarRelationFilter, BankWhereInput> | null
    steps?: SessionStepListRelationFilter
    transactions?: ScrapedTransactionListRelationFilter
    balances?: ScrapedBalanceListRelationFilter
    mutations?: BankMutationListRelationFilter
  }

  export type ScrapingSessionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    bankId?: SortOrderInput | SortOrder
    status?: SortOrder
    currentStep?: SortOrderInput | SortOrder
    browserSessionId?: SortOrderInput | SortOrder
    cookies?: SortOrderInput | SortOrder
    encryptedUsername?: SortOrderInput | SortOrder
    encryptedPassword?: SortOrderInput | SortOrder
    encryptedPin?: SortOrderInput | SortOrder
    scrapingConfig?: SortOrderInput | SortOrder
    scrapedData?: SortOrderInput | SortOrder
    reportUrl?: SortOrderInput | SortOrder
    mutationData?: SortOrderInput | SortOrder
    mutationResult?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    errorStep?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    bank?: BankOrderByWithRelationInput
    steps?: SessionStepOrderByRelationAggregateInput
    transactions?: ScrapedTransactionOrderByRelationAggregateInput
    balances?: ScrapedBalanceOrderByRelationAggregateInput
    mutations?: BankMutationOrderByRelationAggregateInput
  }

  export type ScrapingSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    browserSessionId?: string
    AND?: ScrapingSessionWhereInput | ScrapingSessionWhereInput[]
    OR?: ScrapingSessionWhereInput[]
    NOT?: ScrapingSessionWhereInput | ScrapingSessionWhereInput[]
    userId?: StringFilter<"ScrapingSession"> | string
    bankId?: StringNullableFilter<"ScrapingSession"> | string | null
    status?: EnumSessionStatusFilter<"ScrapingSession"> | $Enums.SessionStatus
    currentStep?: StringNullableFilter<"ScrapingSession"> | string | null
    cookies?: JsonNullableFilter<"ScrapingSession">
    encryptedUsername?: StringNullableFilter<"ScrapingSession"> | string | null
    encryptedPassword?: StringNullableFilter<"ScrapingSession"> | string | null
    encryptedPin?: StringNullableFilter<"ScrapingSession"> | string | null
    scrapingConfig?: JsonNullableFilter<"ScrapingSession">
    scrapedData?: JsonNullableFilter<"ScrapingSession">
    reportUrl?: StringNullableFilter<"ScrapingSession"> | string | null
    mutationData?: JsonNullableFilter<"ScrapingSession">
    mutationResult?: JsonNullableFilter<"ScrapingSession">
    errorMessage?: StringNullableFilter<"ScrapingSession"> | string | null
    errorStep?: StringNullableFilter<"ScrapingSession"> | string | null
    expiresAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    startedAt?: DateTimeNullableFilter<"ScrapingSession"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"ScrapingSession"> | Date | string | null
    createdAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    updatedAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    bank?: XOR<BankNullableScalarRelationFilter, BankWhereInput> | null
    steps?: SessionStepListRelationFilter
    transactions?: ScrapedTransactionListRelationFilter
    balances?: ScrapedBalanceListRelationFilter
    mutations?: BankMutationListRelationFilter
  }, "id" | "browserSessionId">

  export type ScrapingSessionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    bankId?: SortOrderInput | SortOrder
    status?: SortOrder
    currentStep?: SortOrderInput | SortOrder
    browserSessionId?: SortOrderInput | SortOrder
    cookies?: SortOrderInput | SortOrder
    encryptedUsername?: SortOrderInput | SortOrder
    encryptedPassword?: SortOrderInput | SortOrder
    encryptedPin?: SortOrderInput | SortOrder
    scrapingConfig?: SortOrderInput | SortOrder
    scrapedData?: SortOrderInput | SortOrder
    reportUrl?: SortOrderInput | SortOrder
    mutationData?: SortOrderInput | SortOrder
    mutationResult?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    errorStep?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ScrapingSessionCountOrderByAggregateInput
    _max?: ScrapingSessionMaxOrderByAggregateInput
    _min?: ScrapingSessionMinOrderByAggregateInput
  }

  export type ScrapingSessionScalarWhereWithAggregatesInput = {
    AND?: ScrapingSessionScalarWhereWithAggregatesInput | ScrapingSessionScalarWhereWithAggregatesInput[]
    OR?: ScrapingSessionScalarWhereWithAggregatesInput[]
    NOT?: ScrapingSessionScalarWhereWithAggregatesInput | ScrapingSessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ScrapingSession"> | string
    userId?: StringWithAggregatesFilter<"ScrapingSession"> | string
    bankId?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    status?: EnumSessionStatusWithAggregatesFilter<"ScrapingSession"> | $Enums.SessionStatus
    currentStep?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    browserSessionId?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    cookies?: JsonNullableWithAggregatesFilter<"ScrapingSession">
    encryptedUsername?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    encryptedPassword?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    encryptedPin?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    scrapingConfig?: JsonNullableWithAggregatesFilter<"ScrapingSession">
    scrapedData?: JsonNullableWithAggregatesFilter<"ScrapingSession">
    reportUrl?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    mutationData?: JsonNullableWithAggregatesFilter<"ScrapingSession">
    mutationResult?: JsonNullableWithAggregatesFilter<"ScrapingSession">
    errorMessage?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    errorStep?: StringNullableWithAggregatesFilter<"ScrapingSession"> | string | null
    expiresAt?: DateTimeWithAggregatesFilter<"ScrapingSession"> | Date | string
    startedAt?: DateTimeNullableWithAggregatesFilter<"ScrapingSession"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"ScrapingSession"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ScrapingSession"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ScrapingSession"> | Date | string
  }

  export type SessionStepWhereInput = {
    AND?: SessionStepWhereInput | SessionStepWhereInput[]
    OR?: SessionStepWhereInput[]
    NOT?: SessionStepWhereInput | SessionStepWhereInput[]
    id?: StringFilter<"SessionStep"> | string
    scrapingSessionId?: StringFilter<"SessionStep"> | string
    stepName?: StringFilter<"SessionStep"> | string
    stepOrder?: IntFilter<"SessionStep"> | number
    status?: EnumStepStatusFilter<"SessionStep"> | $Enums.StepStatus
    inputData?: JsonNullableFilter<"SessionStep">
    outputData?: JsonNullableFilter<"SessionStep">
    errorMessage?: StringNullableFilter<"SessionStep"> | string | null
    startedAt?: DateTimeNullableFilter<"SessionStep"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"SessionStep"> | Date | string | null
    createdAt?: DateTimeFilter<"SessionStep"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }

  export type SessionStepOrderByWithRelationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    stepName?: SortOrder
    stepOrder?: SortOrder
    status?: SortOrder
    inputData?: SortOrderInput | SortOrder
    outputData?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    scrapingSession?: ScrapingSessionOrderByWithRelationInput
  }

  export type SessionStepWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SessionStepWhereInput | SessionStepWhereInput[]
    OR?: SessionStepWhereInput[]
    NOT?: SessionStepWhereInput | SessionStepWhereInput[]
    scrapingSessionId?: StringFilter<"SessionStep"> | string
    stepName?: StringFilter<"SessionStep"> | string
    stepOrder?: IntFilter<"SessionStep"> | number
    status?: EnumStepStatusFilter<"SessionStep"> | $Enums.StepStatus
    inputData?: JsonNullableFilter<"SessionStep">
    outputData?: JsonNullableFilter<"SessionStep">
    errorMessage?: StringNullableFilter<"SessionStep"> | string | null
    startedAt?: DateTimeNullableFilter<"SessionStep"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"SessionStep"> | Date | string | null
    createdAt?: DateTimeFilter<"SessionStep"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }, "id">

  export type SessionStepOrderByWithAggregationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    stepName?: SortOrder
    stepOrder?: SortOrder
    status?: SortOrder
    inputData?: SortOrderInput | SortOrder
    outputData?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    startedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: SessionStepCountOrderByAggregateInput
    _avg?: SessionStepAvgOrderByAggregateInput
    _max?: SessionStepMaxOrderByAggregateInput
    _min?: SessionStepMinOrderByAggregateInput
    _sum?: SessionStepSumOrderByAggregateInput
  }

  export type SessionStepScalarWhereWithAggregatesInput = {
    AND?: SessionStepScalarWhereWithAggregatesInput | SessionStepScalarWhereWithAggregatesInput[]
    OR?: SessionStepScalarWhereWithAggregatesInput[]
    NOT?: SessionStepScalarWhereWithAggregatesInput | SessionStepScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SessionStep"> | string
    scrapingSessionId?: StringWithAggregatesFilter<"SessionStep"> | string
    stepName?: StringWithAggregatesFilter<"SessionStep"> | string
    stepOrder?: IntWithAggregatesFilter<"SessionStep"> | number
    status?: EnumStepStatusWithAggregatesFilter<"SessionStep"> | $Enums.StepStatus
    inputData?: JsonNullableWithAggregatesFilter<"SessionStep">
    outputData?: JsonNullableWithAggregatesFilter<"SessionStep">
    errorMessage?: StringNullableWithAggregatesFilter<"SessionStep"> | string | null
    startedAt?: DateTimeNullableWithAggregatesFilter<"SessionStep"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"SessionStep"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SessionStep"> | Date | string
  }

  export type ScrapedTransactionWhereInput = {
    AND?: ScrapedTransactionWhereInput | ScrapedTransactionWhereInput[]
    OR?: ScrapedTransactionWhereInput[]
    NOT?: ScrapedTransactionWhereInput | ScrapedTransactionWhereInput[]
    id?: StringFilter<"ScrapedTransaction"> | string
    scrapingSessionId?: StringFilter<"ScrapedTransaction"> | string
    transactionDate?: DateTimeFilter<"ScrapedTransaction"> | Date | string
    postingDate?: DateTimeNullableFilter<"ScrapedTransaction"> | Date | string | null
    description?: StringFilter<"ScrapedTransaction"> | string
    amount?: DecimalFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string
    type?: StringFilter<"ScrapedTransaction"> | string
    balance?: DecimalNullableFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: StringNullableFilter<"ScrapedTransaction"> | string | null
    rawData?: JsonNullableFilter<"ScrapedTransaction">
    createdAt?: DateTimeFilter<"ScrapedTransaction"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }

  export type ScrapedTransactionOrderByWithRelationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    transactionDate?: SortOrder
    postingDate?: SortOrderInput | SortOrder
    description?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    balance?: SortOrderInput | SortOrder
    referenceNumber?: SortOrderInput | SortOrder
    rawData?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    scrapingSession?: ScrapingSessionOrderByWithRelationInput
  }

  export type ScrapedTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ScrapedTransactionWhereInput | ScrapedTransactionWhereInput[]
    OR?: ScrapedTransactionWhereInput[]
    NOT?: ScrapedTransactionWhereInput | ScrapedTransactionWhereInput[]
    scrapingSessionId?: StringFilter<"ScrapedTransaction"> | string
    transactionDate?: DateTimeFilter<"ScrapedTransaction"> | Date | string
    postingDate?: DateTimeNullableFilter<"ScrapedTransaction"> | Date | string | null
    description?: StringFilter<"ScrapedTransaction"> | string
    amount?: DecimalFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string
    type?: StringFilter<"ScrapedTransaction"> | string
    balance?: DecimalNullableFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: StringNullableFilter<"ScrapedTransaction"> | string | null
    rawData?: JsonNullableFilter<"ScrapedTransaction">
    createdAt?: DateTimeFilter<"ScrapedTransaction"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }, "id">

  export type ScrapedTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    transactionDate?: SortOrder
    postingDate?: SortOrderInput | SortOrder
    description?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    balance?: SortOrderInput | SortOrder
    referenceNumber?: SortOrderInput | SortOrder
    rawData?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ScrapedTransactionCountOrderByAggregateInput
    _avg?: ScrapedTransactionAvgOrderByAggregateInput
    _max?: ScrapedTransactionMaxOrderByAggregateInput
    _min?: ScrapedTransactionMinOrderByAggregateInput
    _sum?: ScrapedTransactionSumOrderByAggregateInput
  }

  export type ScrapedTransactionScalarWhereWithAggregatesInput = {
    AND?: ScrapedTransactionScalarWhereWithAggregatesInput | ScrapedTransactionScalarWhereWithAggregatesInput[]
    OR?: ScrapedTransactionScalarWhereWithAggregatesInput[]
    NOT?: ScrapedTransactionScalarWhereWithAggregatesInput | ScrapedTransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ScrapedTransaction"> | string
    scrapingSessionId?: StringWithAggregatesFilter<"ScrapedTransaction"> | string
    transactionDate?: DateTimeWithAggregatesFilter<"ScrapedTransaction"> | Date | string
    postingDate?: DateTimeNullableWithAggregatesFilter<"ScrapedTransaction"> | Date | string | null
    description?: StringWithAggregatesFilter<"ScrapedTransaction"> | string
    amount?: DecimalWithAggregatesFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string
    type?: StringWithAggregatesFilter<"ScrapedTransaction"> | string
    balance?: DecimalNullableWithAggregatesFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: StringNullableWithAggregatesFilter<"ScrapedTransaction"> | string | null
    rawData?: JsonNullableWithAggregatesFilter<"ScrapedTransaction">
    createdAt?: DateTimeWithAggregatesFilter<"ScrapedTransaction"> | Date | string
  }

  export type ScrapedBalanceWhereInput = {
    AND?: ScrapedBalanceWhereInput | ScrapedBalanceWhereInput[]
    OR?: ScrapedBalanceWhereInput[]
    NOT?: ScrapedBalanceWhereInput | ScrapedBalanceWhereInput[]
    id?: StringFilter<"ScrapedBalance"> | string
    scrapingSessionId?: StringFilter<"ScrapedBalance"> | string
    accountNumber?: StringNullableFilter<"ScrapedBalance"> | string | null
    accountName?: StringNullableFilter<"ScrapedBalance"> | string | null
    balance?: DecimalFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string
    availableBalance?: DecimalNullableFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string | null
    currency?: StringFilter<"ScrapedBalance"> | string
    scrapedAt?: DateTimeFilter<"ScrapedBalance"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }

  export type ScrapedBalanceOrderByWithRelationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    accountNumber?: SortOrderInput | SortOrder
    accountName?: SortOrderInput | SortOrder
    balance?: SortOrder
    availableBalance?: SortOrderInput | SortOrder
    currency?: SortOrder
    scrapedAt?: SortOrder
    scrapingSession?: ScrapingSessionOrderByWithRelationInput
  }

  export type ScrapedBalanceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ScrapedBalanceWhereInput | ScrapedBalanceWhereInput[]
    OR?: ScrapedBalanceWhereInput[]
    NOT?: ScrapedBalanceWhereInput | ScrapedBalanceWhereInput[]
    scrapingSessionId?: StringFilter<"ScrapedBalance"> | string
    accountNumber?: StringNullableFilter<"ScrapedBalance"> | string | null
    accountName?: StringNullableFilter<"ScrapedBalance"> | string | null
    balance?: DecimalFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string
    availableBalance?: DecimalNullableFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string | null
    currency?: StringFilter<"ScrapedBalance"> | string
    scrapedAt?: DateTimeFilter<"ScrapedBalance"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }, "id">

  export type ScrapedBalanceOrderByWithAggregationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    accountNumber?: SortOrderInput | SortOrder
    accountName?: SortOrderInput | SortOrder
    balance?: SortOrder
    availableBalance?: SortOrderInput | SortOrder
    currency?: SortOrder
    scrapedAt?: SortOrder
    _count?: ScrapedBalanceCountOrderByAggregateInput
    _avg?: ScrapedBalanceAvgOrderByAggregateInput
    _max?: ScrapedBalanceMaxOrderByAggregateInput
    _min?: ScrapedBalanceMinOrderByAggregateInput
    _sum?: ScrapedBalanceSumOrderByAggregateInput
  }

  export type ScrapedBalanceScalarWhereWithAggregatesInput = {
    AND?: ScrapedBalanceScalarWhereWithAggregatesInput | ScrapedBalanceScalarWhereWithAggregatesInput[]
    OR?: ScrapedBalanceScalarWhereWithAggregatesInput[]
    NOT?: ScrapedBalanceScalarWhereWithAggregatesInput | ScrapedBalanceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ScrapedBalance"> | string
    scrapingSessionId?: StringWithAggregatesFilter<"ScrapedBalance"> | string
    accountNumber?: StringNullableWithAggregatesFilter<"ScrapedBalance"> | string | null
    accountName?: StringNullableWithAggregatesFilter<"ScrapedBalance"> | string | null
    balance?: DecimalWithAggregatesFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string
    availableBalance?: DecimalNullableWithAggregatesFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string | null
    currency?: StringWithAggregatesFilter<"ScrapedBalance"> | string
    scrapedAt?: DateTimeWithAggregatesFilter<"ScrapedBalance"> | Date | string
  }

  export type BankMutationWhereInput = {
    AND?: BankMutationWhereInput | BankMutationWhereInput[]
    OR?: BankMutationWhereInput[]
    NOT?: BankMutationWhereInput | BankMutationWhereInput[]
    id?: StringFilter<"BankMutation"> | string
    scrapingSessionId?: StringFilter<"BankMutation"> | string
    type?: EnumMutationTypeFilter<"BankMutation"> | $Enums.MutationType
    status?: EnumMutationStatusFilter<"BankMutation"> | $Enums.MutationStatus
    fromAccount?: StringNullableFilter<"BankMutation"> | string | null
    toAccount?: StringNullableFilter<"BankMutation"> | string | null
    toBankCode?: StringNullableFilter<"BankMutation"> | string | null
    toAccountName?: StringNullableFilter<"BankMutation"> | string | null
    amount?: DecimalFilter<"BankMutation"> | Decimal | DecimalJsLike | number | string
    description?: StringNullableFilter<"BankMutation"> | string | null
    referenceNumber?: StringNullableFilter<"BankMutation"> | string | null
    otpRequired?: BoolFilter<"BankMutation"> | boolean
    otpCode?: StringNullableFilter<"BankMutation"> | string | null
    transactionId?: StringNullableFilter<"BankMutation"> | string | null
    receiptUrl?: StringNullableFilter<"BankMutation"> | string | null
    errorMessage?: StringNullableFilter<"BankMutation"> | string | null
    submittedAt?: DateTimeNullableFilter<"BankMutation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"BankMutation"> | Date | string | null
    createdAt?: DateTimeFilter<"BankMutation"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }

  export type BankMutationOrderByWithRelationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    fromAccount?: SortOrderInput | SortOrder
    toAccount?: SortOrderInput | SortOrder
    toBankCode?: SortOrderInput | SortOrder
    toAccountName?: SortOrderInput | SortOrder
    amount?: SortOrder
    description?: SortOrderInput | SortOrder
    referenceNumber?: SortOrderInput | SortOrder
    otpRequired?: SortOrder
    otpCode?: SortOrderInput | SortOrder
    transactionId?: SortOrderInput | SortOrder
    receiptUrl?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    submittedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    scrapingSession?: ScrapingSessionOrderByWithRelationInput
  }

  export type BankMutationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BankMutationWhereInput | BankMutationWhereInput[]
    OR?: BankMutationWhereInput[]
    NOT?: BankMutationWhereInput | BankMutationWhereInput[]
    scrapingSessionId?: StringFilter<"BankMutation"> | string
    type?: EnumMutationTypeFilter<"BankMutation"> | $Enums.MutationType
    status?: EnumMutationStatusFilter<"BankMutation"> | $Enums.MutationStatus
    fromAccount?: StringNullableFilter<"BankMutation"> | string | null
    toAccount?: StringNullableFilter<"BankMutation"> | string | null
    toBankCode?: StringNullableFilter<"BankMutation"> | string | null
    toAccountName?: StringNullableFilter<"BankMutation"> | string | null
    amount?: DecimalFilter<"BankMutation"> | Decimal | DecimalJsLike | number | string
    description?: StringNullableFilter<"BankMutation"> | string | null
    referenceNumber?: StringNullableFilter<"BankMutation"> | string | null
    otpRequired?: BoolFilter<"BankMutation"> | boolean
    otpCode?: StringNullableFilter<"BankMutation"> | string | null
    transactionId?: StringNullableFilter<"BankMutation"> | string | null
    receiptUrl?: StringNullableFilter<"BankMutation"> | string | null
    errorMessage?: StringNullableFilter<"BankMutation"> | string | null
    submittedAt?: DateTimeNullableFilter<"BankMutation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"BankMutation"> | Date | string | null
    createdAt?: DateTimeFilter<"BankMutation"> | Date | string
    scrapingSession?: XOR<ScrapingSessionScalarRelationFilter, ScrapingSessionWhereInput>
  }, "id">

  export type BankMutationOrderByWithAggregationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    fromAccount?: SortOrderInput | SortOrder
    toAccount?: SortOrderInput | SortOrder
    toBankCode?: SortOrderInput | SortOrder
    toAccountName?: SortOrderInput | SortOrder
    amount?: SortOrder
    description?: SortOrderInput | SortOrder
    referenceNumber?: SortOrderInput | SortOrder
    otpRequired?: SortOrder
    otpCode?: SortOrderInput | SortOrder
    transactionId?: SortOrderInput | SortOrder
    receiptUrl?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    submittedAt?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: BankMutationCountOrderByAggregateInput
    _avg?: BankMutationAvgOrderByAggregateInput
    _max?: BankMutationMaxOrderByAggregateInput
    _min?: BankMutationMinOrderByAggregateInput
    _sum?: BankMutationSumOrderByAggregateInput
  }

  export type BankMutationScalarWhereWithAggregatesInput = {
    AND?: BankMutationScalarWhereWithAggregatesInput | BankMutationScalarWhereWithAggregatesInput[]
    OR?: BankMutationScalarWhereWithAggregatesInput[]
    NOT?: BankMutationScalarWhereWithAggregatesInput | BankMutationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BankMutation"> | string
    scrapingSessionId?: StringWithAggregatesFilter<"BankMutation"> | string
    type?: EnumMutationTypeWithAggregatesFilter<"BankMutation"> | $Enums.MutationType
    status?: EnumMutationStatusWithAggregatesFilter<"BankMutation"> | $Enums.MutationStatus
    fromAccount?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    toAccount?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    toBankCode?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    toAccountName?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    amount?: DecimalWithAggregatesFilter<"BankMutation"> | Decimal | DecimalJsLike | number | string
    description?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    referenceNumber?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    otpRequired?: BoolWithAggregatesFilter<"BankMutation"> | boolean
    otpCode?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    transactionId?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    receiptUrl?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    errorMessage?: StringNullableWithAggregatesFilter<"BankMutation"> | string | null
    submittedAt?: DateTimeNullableWithAggregatesFilter<"BankMutation"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"BankMutation"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"BankMutation"> | Date | string
  }

  export type ReportWhereInput = {
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    id?: StringFilter<"Report"> | string
    scrapingSessionId?: StringFilter<"Report"> | string
    format?: EnumReportFormatFilter<"Report"> | $Enums.ReportFormat
    fileUrl?: StringNullableFilter<"Report"> | string | null
    fileName?: StringNullableFilter<"Report"> | string | null
    fileSize?: IntNullableFilter<"Report"> | number | null
    summary?: JsonNullableFilter<"Report">
    generatedAt?: DateTimeFilter<"Report"> | Date | string
    expiresAt?: DateTimeNullableFilter<"Report"> | Date | string | null
  }

  export type ReportOrderByWithRelationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    format?: SortOrder
    fileUrl?: SortOrderInput | SortOrder
    fileName?: SortOrderInput | SortOrder
    fileSize?: SortOrderInput | SortOrder
    summary?: SortOrderInput | SortOrder
    generatedAt?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
  }

  export type ReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    scrapingSessionId?: string
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    format?: EnumReportFormatFilter<"Report"> | $Enums.ReportFormat
    fileUrl?: StringNullableFilter<"Report"> | string | null
    fileName?: StringNullableFilter<"Report"> | string | null
    fileSize?: IntNullableFilter<"Report"> | number | null
    summary?: JsonNullableFilter<"Report">
    generatedAt?: DateTimeFilter<"Report"> | Date | string
    expiresAt?: DateTimeNullableFilter<"Report"> | Date | string | null
  }, "id" | "scrapingSessionId">

  export type ReportOrderByWithAggregationInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    format?: SortOrder
    fileUrl?: SortOrderInput | SortOrder
    fileName?: SortOrderInput | SortOrder
    fileSize?: SortOrderInput | SortOrder
    summary?: SortOrderInput | SortOrder
    generatedAt?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    _count?: ReportCountOrderByAggregateInput
    _avg?: ReportAvgOrderByAggregateInput
    _max?: ReportMaxOrderByAggregateInput
    _min?: ReportMinOrderByAggregateInput
    _sum?: ReportSumOrderByAggregateInput
  }

  export type ReportScalarWhereWithAggregatesInput = {
    AND?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    OR?: ReportScalarWhereWithAggregatesInput[]
    NOT?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Report"> | string
    scrapingSessionId?: StringWithAggregatesFilter<"Report"> | string
    format?: EnumReportFormatWithAggregatesFilter<"Report"> | $Enums.ReportFormat
    fileUrl?: StringNullableWithAggregatesFilter<"Report"> | string | null
    fileName?: StringNullableWithAggregatesFilter<"Report"> | string | null
    fileSize?: IntNullableWithAggregatesFilter<"Report"> | number | null
    summary?: JsonNullableWithAggregatesFilter<"Report">
    generatedAt?: DateTimeWithAggregatesFilter<"Report"> | Date | string
    expiresAt?: DateTimeNullableWithAggregatesFilter<"Report"> | Date | string | null
  }

  export type ActivityLogWhereInput = {
    AND?: ActivityLogWhereInput | ActivityLogWhereInput[]
    OR?: ActivityLogWhereInput[]
    NOT?: ActivityLogWhereInput | ActivityLogWhereInput[]
    id?: StringFilter<"ActivityLog"> | string
    userId?: StringNullableFilter<"ActivityLog"> | string | null
    sessionId?: StringNullableFilter<"ActivityLog"> | string | null
    action?: StringFilter<"ActivityLog"> | string
    resource?: StringNullableFilter<"ActivityLog"> | string | null
    details?: JsonNullableFilter<"ActivityLog">
    ipAddress?: StringNullableFilter<"ActivityLog"> | string | null
    userAgent?: StringNullableFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeFilter<"ActivityLog"> | Date | string
  }

  export type ActivityLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    sessionId?: SortOrderInput | SortOrder
    action?: SortOrder
    resource?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type ActivityLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ActivityLogWhereInput | ActivityLogWhereInput[]
    OR?: ActivityLogWhereInput[]
    NOT?: ActivityLogWhereInput | ActivityLogWhereInput[]
    userId?: StringNullableFilter<"ActivityLog"> | string | null
    sessionId?: StringNullableFilter<"ActivityLog"> | string | null
    action?: StringFilter<"ActivityLog"> | string
    resource?: StringNullableFilter<"ActivityLog"> | string | null
    details?: JsonNullableFilter<"ActivityLog">
    ipAddress?: StringNullableFilter<"ActivityLog"> | string | null
    userAgent?: StringNullableFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeFilter<"ActivityLog"> | Date | string
  }, "id">

  export type ActivityLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    sessionId?: SortOrderInput | SortOrder
    action?: SortOrder
    resource?: SortOrderInput | SortOrder
    details?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ActivityLogCountOrderByAggregateInput
    _max?: ActivityLogMaxOrderByAggregateInput
    _min?: ActivityLogMinOrderByAggregateInput
  }

  export type ActivityLogScalarWhereWithAggregatesInput = {
    AND?: ActivityLogScalarWhereWithAggregatesInput | ActivityLogScalarWhereWithAggregatesInput[]
    OR?: ActivityLogScalarWhereWithAggregatesInput[]
    NOT?: ActivityLogScalarWhereWithAggregatesInput | ActivityLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ActivityLog"> | string
    userId?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    sessionId?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    action?: StringWithAggregatesFilter<"ActivityLog"> | string
    resource?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    details?: JsonNullableWithAggregatesFilter<"ActivityLog">
    ipAddress?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"ActivityLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ActivityLog"> | Date | string
  }

  export type WebhookConfigWhereInput = {
    AND?: WebhookConfigWhereInput | WebhookConfigWhereInput[]
    OR?: WebhookConfigWhereInput[]
    NOT?: WebhookConfigWhereInput | WebhookConfigWhereInput[]
    id?: StringFilter<"WebhookConfig"> | string
    userId?: StringFilter<"WebhookConfig"> | string
    url?: StringFilter<"WebhookConfig"> | string
    events?: StringNullableListFilter<"WebhookConfig">
    secret?: StringFilter<"WebhookConfig"> | string
    isActive?: BoolFilter<"WebhookConfig"> | boolean
    createdAt?: DateTimeFilter<"WebhookConfig"> | Date | string
    updatedAt?: DateTimeFilter<"WebhookConfig"> | Date | string
  }

  export type WebhookConfigOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    url?: SortOrder
    events?: SortOrder
    secret?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WebhookConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WebhookConfigWhereInput | WebhookConfigWhereInput[]
    OR?: WebhookConfigWhereInput[]
    NOT?: WebhookConfigWhereInput | WebhookConfigWhereInput[]
    userId?: StringFilter<"WebhookConfig"> | string
    url?: StringFilter<"WebhookConfig"> | string
    events?: StringNullableListFilter<"WebhookConfig">
    secret?: StringFilter<"WebhookConfig"> | string
    isActive?: BoolFilter<"WebhookConfig"> | boolean
    createdAt?: DateTimeFilter<"WebhookConfig"> | Date | string
    updatedAt?: DateTimeFilter<"WebhookConfig"> | Date | string
  }, "id">

  export type WebhookConfigOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    url?: SortOrder
    events?: SortOrder
    secret?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WebhookConfigCountOrderByAggregateInput
    _max?: WebhookConfigMaxOrderByAggregateInput
    _min?: WebhookConfigMinOrderByAggregateInput
  }

  export type WebhookConfigScalarWhereWithAggregatesInput = {
    AND?: WebhookConfigScalarWhereWithAggregatesInput | WebhookConfigScalarWhereWithAggregatesInput[]
    OR?: WebhookConfigScalarWhereWithAggregatesInput[]
    NOT?: WebhookConfigScalarWhereWithAggregatesInput | WebhookConfigScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WebhookConfig"> | string
    userId?: StringWithAggregatesFilter<"WebhookConfig"> | string
    url?: StringWithAggregatesFilter<"WebhookConfig"> | string
    events?: StringNullableListFilter<"WebhookConfig">
    secret?: StringWithAggregatesFilter<"WebhookConfig"> | string
    isActive?: BoolWithAggregatesFilter<"WebhookConfig"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"WebhookConfig"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WebhookConfig"> | Date | string
  }

  export type WebhookEventWhereInput = {
    AND?: WebhookEventWhereInput | WebhookEventWhereInput[]
    OR?: WebhookEventWhereInput[]
    NOT?: WebhookEventWhereInput | WebhookEventWhereInput[]
    id?: StringFilter<"WebhookEvent"> | string
    webhookId?: StringNullableFilter<"WebhookEvent"> | string | null
    event?: StringFilter<"WebhookEvent"> | string
    payload?: JsonFilter<"WebhookEvent">
    signature?: StringNullableFilter<"WebhookEvent"> | string | null
    attempts?: IntFilter<"WebhookEvent"> | number
    lastAttempt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    delivered?: BoolFilter<"WebhookEvent"> | boolean
    response?: StringNullableFilter<"WebhookEvent"> | string | null
    statusCode?: IntNullableFilter<"WebhookEvent"> | number | null
    createdAt?: DateTimeFilter<"WebhookEvent"> | Date | string
  }

  export type WebhookEventOrderByWithRelationInput = {
    id?: SortOrder
    webhookId?: SortOrderInput | SortOrder
    event?: SortOrder
    payload?: SortOrder
    signature?: SortOrderInput | SortOrder
    attempts?: SortOrder
    lastAttempt?: SortOrderInput | SortOrder
    delivered?: SortOrder
    response?: SortOrderInput | SortOrder
    statusCode?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WebhookEventWhereInput | WebhookEventWhereInput[]
    OR?: WebhookEventWhereInput[]
    NOT?: WebhookEventWhereInput | WebhookEventWhereInput[]
    webhookId?: StringNullableFilter<"WebhookEvent"> | string | null
    event?: StringFilter<"WebhookEvent"> | string
    payload?: JsonFilter<"WebhookEvent">
    signature?: StringNullableFilter<"WebhookEvent"> | string | null
    attempts?: IntFilter<"WebhookEvent"> | number
    lastAttempt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    delivered?: BoolFilter<"WebhookEvent"> | boolean
    response?: StringNullableFilter<"WebhookEvent"> | string | null
    statusCode?: IntNullableFilter<"WebhookEvent"> | number | null
    createdAt?: DateTimeFilter<"WebhookEvent"> | Date | string
  }, "id">

  export type WebhookEventOrderByWithAggregationInput = {
    id?: SortOrder
    webhookId?: SortOrderInput | SortOrder
    event?: SortOrder
    payload?: SortOrder
    signature?: SortOrderInput | SortOrder
    attempts?: SortOrder
    lastAttempt?: SortOrderInput | SortOrder
    delivered?: SortOrder
    response?: SortOrderInput | SortOrder
    statusCode?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: WebhookEventCountOrderByAggregateInput
    _avg?: WebhookEventAvgOrderByAggregateInput
    _max?: WebhookEventMaxOrderByAggregateInput
    _min?: WebhookEventMinOrderByAggregateInput
    _sum?: WebhookEventSumOrderByAggregateInput
  }

  export type WebhookEventScalarWhereWithAggregatesInput = {
    AND?: WebhookEventScalarWhereWithAggregatesInput | WebhookEventScalarWhereWithAggregatesInput[]
    OR?: WebhookEventScalarWhereWithAggregatesInput[]
    NOT?: WebhookEventScalarWhereWithAggregatesInput | WebhookEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WebhookEvent"> | string
    webhookId?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    event?: StringWithAggregatesFilter<"WebhookEvent"> | string
    payload?: JsonWithAggregatesFilter<"WebhookEvent">
    signature?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    attempts?: IntWithAggregatesFilter<"WebhookEvent"> | number
    lastAttempt?: DateTimeNullableWithAggregatesFilter<"WebhookEvent"> | Date | string | null
    delivered?: BoolWithAggregatesFilter<"WebhookEvent"> | boolean
    response?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    statusCode?: IntNullableWithAggregatesFilter<"WebhookEvent"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"WebhookEvent"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
    scrapingSessions?: ScrapingSessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
    scrapingSessions?: ScrapingSessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
    scrapingSessions?: ScrapingSessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
    scrapingSessions?: ScrapingSessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateInput = {
    id?: string
    token: string
    refreshToken?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSessionsInput
  }

  export type SessionUncheckedCreateInput = {
    id?: string
    userId: string
    token: string
    refreshToken?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionCreateManyInput = {
    id?: string
    userId: string
    token: string
    refreshToken?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankCreateInput = {
    id?: string
    code: string
    name: string
    logoUrl?: string | null
    loginUrl: string
    baseUrl: string
    selectors: JsonNullValueInput | InputJsonValue
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    scrapingSessions?: ScrapingSessionCreateNestedManyWithoutBankInput
  }

  export type BankUncheckedCreateInput = {
    id?: string
    code: string
    name: string
    logoUrl?: string | null
    loginUrl: string
    baseUrl: string
    selectors: JsonNullValueInput | InputJsonValue
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    scrapingSessions?: ScrapingSessionUncheckedCreateNestedManyWithoutBankInput
  }

  export type BankUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    loginUrl?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    selectors?: JsonNullValueInput | InputJsonValue
    supportsBalance?: BoolFieldUpdateOperationsInput | boolean
    supportsTransactions?: BoolFieldUpdateOperationsInput | boolean
    supportsMutation?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSessions?: ScrapingSessionUpdateManyWithoutBankNestedInput
  }

  export type BankUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    loginUrl?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    selectors?: JsonNullValueInput | InputJsonValue
    supportsBalance?: BoolFieldUpdateOperationsInput | boolean
    supportsTransactions?: BoolFieldUpdateOperationsInput | boolean
    supportsMutation?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSessions?: ScrapingSessionUncheckedUpdateManyWithoutBankNestedInput
  }

  export type BankCreateManyInput = {
    id?: string
    code: string
    name: string
    logoUrl?: string | null
    loginUrl: string
    baseUrl: string
    selectors: JsonNullValueInput | InputJsonValue
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BankUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    loginUrl?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    selectors?: JsonNullValueInput | InputJsonValue
    supportsBalance?: BoolFieldUpdateOperationsInput | boolean
    supportsTransactions?: BoolFieldUpdateOperationsInput | boolean
    supportsMutation?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    loginUrl?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    selectors?: JsonNullValueInput | InputJsonValue
    supportsBalance?: BoolFieldUpdateOperationsInput | boolean
    supportsTransactions?: BoolFieldUpdateOperationsInput | boolean
    supportsMutation?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapingSessionCreateInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutScrapingSessionsInput
    bank?: BankCreateNestedOneWithoutScrapingSessionsInput
    steps?: SessionStepCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateInput = {
    id?: string
    userId: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    steps?: SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutScrapingSessionsNestedInput
    bank?: BankUpdateOneWithoutScrapingSessionsNestedInput
    steps?: SessionStepUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionCreateManyInput = {
    id?: string
    userId: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ScrapingSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapingSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepCreateInput = {
    id?: string
    stepName: string
    stepOrder: number
    status?: $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    scrapingSession: ScrapingSessionCreateNestedOneWithoutStepsInput
  }

  export type SessionStepUncheckedCreateInput = {
    id?: string
    scrapingSessionId: string
    stepName: string
    stepOrder: number
    status?: $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SessionStepUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSession?: ScrapingSessionUpdateOneRequiredWithoutStepsNestedInput
  }

  export type SessionStepUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepCreateManyInput = {
    id?: string
    scrapingSessionId: string
    stepName: string
    stepOrder: number
    status?: $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SessionStepUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedTransactionCreateInput = {
    id?: string
    transactionDate: Date | string
    postingDate?: Date | string | null
    description: string
    amount: Decimal | DecimalJsLike | number | string
    type: string
    balance?: Decimal | DecimalJsLike | number | string | null
    referenceNumber?: string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    scrapingSession: ScrapingSessionCreateNestedOneWithoutTransactionsInput
  }

  export type ScrapedTransactionUncheckedCreateInput = {
    id?: string
    scrapingSessionId: string
    transactionDate: Date | string
    postingDate?: Date | string | null
    description: string
    amount: Decimal | DecimalJsLike | number | string
    type: string
    balance?: Decimal | DecimalJsLike | number | string | null
    referenceNumber?: string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ScrapedTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSession?: ScrapingSessionUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type ScrapedTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedTransactionCreateManyInput = {
    id?: string
    scrapingSessionId: string
    transactionDate: Date | string
    postingDate?: Date | string | null
    description: string
    amount: Decimal | DecimalJsLike | number | string
    type: string
    balance?: Decimal | DecimalJsLike | number | string | null
    referenceNumber?: string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ScrapedTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedBalanceCreateInput = {
    id?: string
    accountNumber?: string | null
    accountName?: string | null
    balance: Decimal | DecimalJsLike | number | string
    availableBalance?: Decimal | DecimalJsLike | number | string | null
    currency?: string
    scrapedAt?: Date | string
    scrapingSession: ScrapingSessionCreateNestedOneWithoutBalancesInput
  }

  export type ScrapedBalanceUncheckedCreateInput = {
    id?: string
    scrapingSessionId: string
    accountNumber?: string | null
    accountName?: string | null
    balance: Decimal | DecimalJsLike | number | string
    availableBalance?: Decimal | DecimalJsLike | number | string | null
    currency?: string
    scrapedAt?: Date | string
  }

  export type ScrapedBalanceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSession?: ScrapingSessionUpdateOneRequiredWithoutBalancesNestedInput
  }

  export type ScrapedBalanceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedBalanceCreateManyInput = {
    id?: string
    scrapingSessionId: string
    accountNumber?: string | null
    accountName?: string | null
    balance: Decimal | DecimalJsLike | number | string
    availableBalance?: Decimal | DecimalJsLike | number | string | null
    currency?: string
    scrapedAt?: Date | string
  }

  export type ScrapedBalanceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedBalanceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankMutationCreateInput = {
    id?: string
    type: $Enums.MutationType
    status?: $Enums.MutationStatus
    fromAccount?: string | null
    toAccount?: string | null
    toBankCode?: string | null
    toAccountName?: string | null
    amount: Decimal | DecimalJsLike | number | string
    description?: string | null
    referenceNumber?: string | null
    otpRequired?: boolean
    otpCode?: string | null
    transactionId?: string | null
    receiptUrl?: string | null
    errorMessage?: string | null
    submittedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    scrapingSession: ScrapingSessionCreateNestedOneWithoutMutationsInput
  }

  export type BankMutationUncheckedCreateInput = {
    id?: string
    scrapingSessionId: string
    type: $Enums.MutationType
    status?: $Enums.MutationStatus
    fromAccount?: string | null
    toAccount?: string | null
    toBankCode?: string | null
    toAccountName?: string | null
    amount: Decimal | DecimalJsLike | number | string
    description?: string | null
    referenceNumber?: string | null
    otpRequired?: boolean
    otpCode?: string | null
    transactionId?: string | null
    receiptUrl?: string | null
    errorMessage?: string | null
    submittedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BankMutationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSession?: ScrapingSessionUpdateOneRequiredWithoutMutationsNestedInput
  }

  export type BankMutationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankMutationCreateManyInput = {
    id?: string
    scrapingSessionId: string
    type: $Enums.MutationType
    status?: $Enums.MutationStatus
    fromAccount?: string | null
    toAccount?: string | null
    toBankCode?: string | null
    toAccountName?: string | null
    amount: Decimal | DecimalJsLike | number | string
    description?: string | null
    referenceNumber?: string | null
    otpRequired?: boolean
    otpCode?: string | null
    transactionId?: string | null
    receiptUrl?: string | null
    errorMessage?: string | null
    submittedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BankMutationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankMutationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportCreateInput = {
    id?: string
    scrapingSessionId: string
    format?: $Enums.ReportFormat
    fileUrl?: string | null
    fileName?: string | null
    fileSize?: number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type ReportUncheckedCreateInput = {
    id?: string
    scrapingSessionId: string
    format?: $Enums.ReportFormat
    fileUrl?: string | null
    fileName?: string | null
    fileSize?: number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type ReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    format?: EnumReportFormatFieldUpdateOperationsInput | $Enums.ReportFormat
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    format?: EnumReportFormatFieldUpdateOperationsInput | $Enums.ReportFormat
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReportCreateManyInput = {
    id?: string
    scrapingSessionId: string
    format?: $Enums.ReportFormat
    fileUrl?: string | null
    fileName?: string | null
    fileSize?: number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type ReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    format?: EnumReportFormatFieldUpdateOperationsInput | $Enums.ReportFormat
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    scrapingSessionId?: StringFieldUpdateOperationsInput | string
    format?: EnumReportFormatFieldUpdateOperationsInput | $Enums.ReportFormat
    fileUrl?: NullableStringFieldUpdateOperationsInput | string | null
    fileName?: NullableStringFieldUpdateOperationsInput | string | null
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    summary?: NullableJsonNullValueInput | InputJsonValue
    generatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ActivityLogCreateInput = {
    id?: string
    userId?: string | null
    sessionId?: string | null
    action: string
    resource?: string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogUncheckedCreateInput = {
    id?: string
    userId?: string | null
    sessionId?: string | null
    action: string
    resource?: string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    resource?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    resource?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogCreateManyInput = {
    id?: string
    userId?: string | null
    sessionId?: string | null
    action: string
    resource?: string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type ActivityLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    resource?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivityLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    sessionId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    resource?: NullableStringFieldUpdateOperationsInput | string | null
    details?: NullableJsonNullValueInput | InputJsonValue
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookConfigCreateInput = {
    id?: string
    userId: string
    url: string
    events?: WebhookConfigCreateeventsInput | string[]
    secret: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WebhookConfigUncheckedCreateInput = {
    id?: string
    userId: string
    url: string
    events?: WebhookConfigCreateeventsInput | string[]
    secret: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WebhookConfigUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    events?: WebhookConfigUpdateeventsInput | string[]
    secret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookConfigUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    events?: WebhookConfigUpdateeventsInput | string[]
    secret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookConfigCreateManyInput = {
    id?: string
    userId: string
    url: string
    events?: WebhookConfigCreateeventsInput | string[]
    secret: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WebhookConfigUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    events?: WebhookConfigUpdateeventsInput | string[]
    secret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookConfigUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    events?: WebhookConfigUpdateeventsInput | string[]
    secret?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventCreateInput = {
    id?: string
    webhookId?: string | null
    event: string
    payload: JsonNullValueInput | InputJsonValue
    signature?: string | null
    attempts?: number
    lastAttempt?: Date | string | null
    delivered?: boolean
    response?: string | null
    statusCode?: number | null
    createdAt?: Date | string
  }

  export type WebhookEventUncheckedCreateInput = {
    id?: string
    webhookId?: string | null
    event: string
    payload: JsonNullValueInput | InputJsonValue
    signature?: string | null
    attempts?: number
    lastAttempt?: Date | string | null
    delivered?: boolean
    response?: string | null
    statusCode?: number | null
    createdAt?: Date | string
  }

  export type WebhookEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    signature?: NullableStringFieldUpdateOperationsInput | string | null
    attempts?: IntFieldUpdateOperationsInput | number
    lastAttempt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    delivered?: BoolFieldUpdateOperationsInput | boolean
    response?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    signature?: NullableStringFieldUpdateOperationsInput | string | null
    attempts?: IntFieldUpdateOperationsInput | number
    lastAttempt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    delivered?: BoolFieldUpdateOperationsInput | boolean
    response?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventCreateManyInput = {
    id?: string
    webhookId?: string | null
    event: string
    payload: JsonNullValueInput | InputJsonValue
    signature?: string | null
    attempts?: number
    lastAttempt?: Date | string | null
    delivered?: boolean
    response?: string | null
    statusCode?: number | null
    createdAt?: Date | string
  }

  export type WebhookEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    signature?: NullableStringFieldUpdateOperationsInput | string | null
    attempts?: IntFieldUpdateOperationsInput | number
    lastAttempt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    delivered?: BoolFieldUpdateOperationsInput | boolean
    response?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookId?: NullableStringFieldUpdateOperationsInput | string | null
    event?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    signature?: NullableStringFieldUpdateOperationsInput | string | null
    attempts?: IntFieldUpdateOperationsInput | number
    lastAttempt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    delivered?: BoolFieldUpdateOperationsInput | boolean
    response?: NullableStringFieldUpdateOperationsInput | string | null
    statusCode?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SessionListRelationFilter = {
    every?: SessionWhereInput
    some?: SessionWhereInput
    none?: SessionWhereInput
  }

  export type ScrapingSessionListRelationFilter = {
    every?: ScrapingSessionWhereInput
    some?: ScrapingSessionWhereInput
    none?: ScrapingSessionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ScrapingSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    name?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    refreshToken?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    refreshToken?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    token?: SortOrder
    refreshToken?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type BankCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    logoUrl?: SortOrder
    loginUrl?: SortOrder
    baseUrl?: SortOrder
    selectors?: SortOrder
    supportsBalance?: SortOrder
    supportsTransactions?: SortOrder
    supportsMutation?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BankMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    logoUrl?: SortOrder
    loginUrl?: SortOrder
    baseUrl?: SortOrder
    supportsBalance?: SortOrder
    supportsTransactions?: SortOrder
    supportsMutation?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BankMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    logoUrl?: SortOrder
    loginUrl?: SortOrder
    baseUrl?: SortOrder
    supportsBalance?: SortOrder
    supportsTransactions?: SortOrder
    supportsMutation?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionStatus | EnumSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSessionStatusFilter<$PrismaModel> | $Enums.SessionStatus
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BankNullableScalarRelationFilter = {
    is?: BankWhereInput | null
    isNot?: BankWhereInput | null
  }

  export type SessionStepListRelationFilter = {
    every?: SessionStepWhereInput
    some?: SessionStepWhereInput
    none?: SessionStepWhereInput
  }

  export type ScrapedTransactionListRelationFilter = {
    every?: ScrapedTransactionWhereInput
    some?: ScrapedTransactionWhereInput
    none?: ScrapedTransactionWhereInput
  }

  export type ScrapedBalanceListRelationFilter = {
    every?: ScrapedBalanceWhereInput
    some?: ScrapedBalanceWhereInput
    none?: ScrapedBalanceWhereInput
  }

  export type BankMutationListRelationFilter = {
    every?: BankMutationWhereInput
    some?: BankMutationWhereInput
    none?: BankMutationWhereInput
  }

  export type SessionStepOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ScrapedTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ScrapedBalanceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BankMutationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ScrapingSessionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    bankId?: SortOrder
    status?: SortOrder
    currentStep?: SortOrder
    browserSessionId?: SortOrder
    cookies?: SortOrder
    encryptedUsername?: SortOrder
    encryptedPassword?: SortOrder
    encryptedPin?: SortOrder
    scrapingConfig?: SortOrder
    scrapedData?: SortOrder
    reportUrl?: SortOrder
    mutationData?: SortOrder
    mutationResult?: SortOrder
    errorMessage?: SortOrder
    errorStep?: SortOrder
    expiresAt?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ScrapingSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    bankId?: SortOrder
    status?: SortOrder
    currentStep?: SortOrder
    browserSessionId?: SortOrder
    encryptedUsername?: SortOrder
    encryptedPassword?: SortOrder
    encryptedPin?: SortOrder
    reportUrl?: SortOrder
    errorMessage?: SortOrder
    errorStep?: SortOrder
    expiresAt?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ScrapingSessionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    bankId?: SortOrder
    status?: SortOrder
    currentStep?: SortOrder
    browserSessionId?: SortOrder
    encryptedUsername?: SortOrder
    encryptedPassword?: SortOrder
    encryptedPin?: SortOrder
    reportUrl?: SortOrder
    errorMessage?: SortOrder
    errorStep?: SortOrder
    expiresAt?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionStatus | EnumSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SessionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSessionStatusFilter<$PrismaModel>
    _max?: NestedEnumSessionStatusFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumStepStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.StepStatus | EnumStepStatusFieldRefInput<$PrismaModel>
    in?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStepStatusFilter<$PrismaModel> | $Enums.StepStatus
  }

  export type ScrapingSessionScalarRelationFilter = {
    is?: ScrapingSessionWhereInput
    isNot?: ScrapingSessionWhereInput
  }

  export type SessionStepCountOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    stepName?: SortOrder
    stepOrder?: SortOrder
    status?: SortOrder
    inputData?: SortOrder
    outputData?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionStepAvgOrderByAggregateInput = {
    stepOrder?: SortOrder
  }

  export type SessionStepMaxOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    stepName?: SortOrder
    stepOrder?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionStepMinOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    stepName?: SortOrder
    stepOrder?: SortOrder
    status?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionStepSumOrderByAggregateInput = {
    stepOrder?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumStepStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StepStatus | EnumStepStatusFieldRefInput<$PrismaModel>
    in?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStepStatusWithAggregatesFilter<$PrismaModel> | $Enums.StepStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStepStatusFilter<$PrismaModel>
    _max?: NestedEnumStepStatusFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type ScrapedTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    transactionDate?: SortOrder
    postingDate?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    balance?: SortOrder
    referenceNumber?: SortOrder
    rawData?: SortOrder
    createdAt?: SortOrder
  }

  export type ScrapedTransactionAvgOrderByAggregateInput = {
    amount?: SortOrder
    balance?: SortOrder
  }

  export type ScrapedTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    transactionDate?: SortOrder
    postingDate?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    balance?: SortOrder
    referenceNumber?: SortOrder
    createdAt?: SortOrder
  }

  export type ScrapedTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    transactionDate?: SortOrder
    postingDate?: SortOrder
    description?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    balance?: SortOrder
    referenceNumber?: SortOrder
    createdAt?: SortOrder
  }

  export type ScrapedTransactionSumOrderByAggregateInput = {
    amount?: SortOrder
    balance?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type ScrapedBalanceCountOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    accountNumber?: SortOrder
    accountName?: SortOrder
    balance?: SortOrder
    availableBalance?: SortOrder
    currency?: SortOrder
    scrapedAt?: SortOrder
  }

  export type ScrapedBalanceAvgOrderByAggregateInput = {
    balance?: SortOrder
    availableBalance?: SortOrder
  }

  export type ScrapedBalanceMaxOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    accountNumber?: SortOrder
    accountName?: SortOrder
    balance?: SortOrder
    availableBalance?: SortOrder
    currency?: SortOrder
    scrapedAt?: SortOrder
  }

  export type ScrapedBalanceMinOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    accountNumber?: SortOrder
    accountName?: SortOrder
    balance?: SortOrder
    availableBalance?: SortOrder
    currency?: SortOrder
    scrapedAt?: SortOrder
  }

  export type ScrapedBalanceSumOrderByAggregateInput = {
    balance?: SortOrder
    availableBalance?: SortOrder
  }

  export type EnumMutationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationType | EnumMutationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationTypeFilter<$PrismaModel> | $Enums.MutationType
  }

  export type EnumMutationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationStatus | EnumMutationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationStatusFilter<$PrismaModel> | $Enums.MutationStatus
  }

  export type BankMutationCountOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    toBankCode?: SortOrder
    toAccountName?: SortOrder
    amount?: SortOrder
    description?: SortOrder
    referenceNumber?: SortOrder
    otpRequired?: SortOrder
    otpCode?: SortOrder
    transactionId?: SortOrder
    receiptUrl?: SortOrder
    errorMessage?: SortOrder
    submittedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BankMutationAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type BankMutationMaxOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    toBankCode?: SortOrder
    toAccountName?: SortOrder
    amount?: SortOrder
    description?: SortOrder
    referenceNumber?: SortOrder
    otpRequired?: SortOrder
    otpCode?: SortOrder
    transactionId?: SortOrder
    receiptUrl?: SortOrder
    errorMessage?: SortOrder
    submittedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BankMutationMinOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    fromAccount?: SortOrder
    toAccount?: SortOrder
    toBankCode?: SortOrder
    toAccountName?: SortOrder
    amount?: SortOrder
    description?: SortOrder
    referenceNumber?: SortOrder
    otpRequired?: SortOrder
    otpCode?: SortOrder
    transactionId?: SortOrder
    receiptUrl?: SortOrder
    errorMessage?: SortOrder
    submittedAt?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BankMutationSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type EnumMutationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationType | EnumMutationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationTypeWithAggregatesFilter<$PrismaModel> | $Enums.MutationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMutationTypeFilter<$PrismaModel>
    _max?: NestedEnumMutationTypeFilter<$PrismaModel>
  }

  export type EnumMutationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationStatus | EnumMutationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationStatusWithAggregatesFilter<$PrismaModel> | $Enums.MutationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMutationStatusFilter<$PrismaModel>
    _max?: NestedEnumMutationStatusFilter<$PrismaModel>
  }

  export type EnumReportFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportFormat | EnumReportFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumReportFormatFilter<$PrismaModel> | $Enums.ReportFormat
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type ReportCountOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    format?: SortOrder
    fileUrl?: SortOrder
    fileName?: SortOrder
    fileSize?: SortOrder
    summary?: SortOrder
    generatedAt?: SortOrder
    expiresAt?: SortOrder
  }

  export type ReportAvgOrderByAggregateInput = {
    fileSize?: SortOrder
  }

  export type ReportMaxOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    format?: SortOrder
    fileUrl?: SortOrder
    fileName?: SortOrder
    fileSize?: SortOrder
    generatedAt?: SortOrder
    expiresAt?: SortOrder
  }

  export type ReportMinOrderByAggregateInput = {
    id?: SortOrder
    scrapingSessionId?: SortOrder
    format?: SortOrder
    fileUrl?: SortOrder
    fileName?: SortOrder
    fileSize?: SortOrder
    generatedAt?: SortOrder
    expiresAt?: SortOrder
  }

  export type ReportSumOrderByAggregateInput = {
    fileSize?: SortOrder
  }

  export type EnumReportFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportFormat | EnumReportFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumReportFormatWithAggregatesFilter<$PrismaModel> | $Enums.ReportFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportFormatFilter<$PrismaModel>
    _max?: NestedEnumReportFormatFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ActivityLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    action?: SortOrder
    resource?: SortOrder
    details?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type ActivityLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    action?: SortOrder
    resource?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type ActivityLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sessionId?: SortOrder
    action?: SortOrder
    resource?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type WebhookConfigCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    url?: SortOrder
    events?: SortOrder
    secret?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WebhookConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    url?: SortOrder
    secret?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WebhookConfigMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    url?: SortOrder
    secret?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WebhookEventCountOrderByAggregateInput = {
    id?: SortOrder
    webhookId?: SortOrder
    event?: SortOrder
    payload?: SortOrder
    signature?: SortOrder
    attempts?: SortOrder
    lastAttempt?: SortOrder
    delivered?: SortOrder
    response?: SortOrder
    statusCode?: SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventAvgOrderByAggregateInput = {
    attempts?: SortOrder
    statusCode?: SortOrder
  }

  export type WebhookEventMaxOrderByAggregateInput = {
    id?: SortOrder
    webhookId?: SortOrder
    event?: SortOrder
    signature?: SortOrder
    attempts?: SortOrder
    lastAttempt?: SortOrder
    delivered?: SortOrder
    response?: SortOrder
    statusCode?: SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventMinOrderByAggregateInput = {
    id?: SortOrder
    webhookId?: SortOrder
    event?: SortOrder
    signature?: SortOrder
    attempts?: SortOrder
    lastAttempt?: SortOrder
    delivered?: SortOrder
    response?: SortOrder
    statusCode?: SortOrder
    createdAt?: SortOrder
  }

  export type WebhookEventSumOrderByAggregateInput = {
    attempts?: SortOrder
    statusCode?: SortOrder
  }

  export type SessionCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type ScrapingSessionCreateNestedManyWithoutUserInput = {
    create?: XOR<ScrapingSessionCreateWithoutUserInput, ScrapingSessionUncheckedCreateWithoutUserInput> | ScrapingSessionCreateWithoutUserInput[] | ScrapingSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutUserInput | ScrapingSessionCreateOrConnectWithoutUserInput[]
    createMany?: ScrapingSessionCreateManyUserInputEnvelope
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
  }

  export type SessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
  }

  export type ScrapingSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ScrapingSessionCreateWithoutUserInput, ScrapingSessionUncheckedCreateWithoutUserInput> | ScrapingSessionCreateWithoutUserInput[] | ScrapingSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutUserInput | ScrapingSessionCreateOrConnectWithoutUserInput[]
    createMany?: ScrapingSessionCreateManyUserInputEnvelope
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type ScrapingSessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutUserInput, ScrapingSessionUncheckedCreateWithoutUserInput> | ScrapingSessionCreateWithoutUserInput[] | ScrapingSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutUserInput | ScrapingSessionCreateOrConnectWithoutUserInput[]
    upsert?: ScrapingSessionUpsertWithWhereUniqueWithoutUserInput | ScrapingSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ScrapingSessionCreateManyUserInputEnvelope
    set?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    disconnect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    delete?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    update?: ScrapingSessionUpdateWithWhereUniqueWithoutUserInput | ScrapingSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ScrapingSessionUpdateManyWithWhereWithoutUserInput | ScrapingSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ScrapingSessionScalarWhereInput | ScrapingSessionScalarWhereInput[]
  }

  export type SessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput> | SessionCreateWithoutUserInput[] | SessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SessionCreateOrConnectWithoutUserInput | SessionCreateOrConnectWithoutUserInput[]
    upsert?: SessionUpsertWithWhereUniqueWithoutUserInput | SessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SessionCreateManyUserInputEnvelope
    set?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    disconnect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    delete?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    connect?: SessionWhereUniqueInput | SessionWhereUniqueInput[]
    update?: SessionUpdateWithWhereUniqueWithoutUserInput | SessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SessionUpdateManyWithWhereWithoutUserInput | SessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SessionScalarWhereInput | SessionScalarWhereInput[]
  }

  export type ScrapingSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutUserInput, ScrapingSessionUncheckedCreateWithoutUserInput> | ScrapingSessionCreateWithoutUserInput[] | ScrapingSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutUserInput | ScrapingSessionCreateOrConnectWithoutUserInput[]
    upsert?: ScrapingSessionUpsertWithWhereUniqueWithoutUserInput | ScrapingSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ScrapingSessionCreateManyUserInputEnvelope
    set?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    disconnect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    delete?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    update?: ScrapingSessionUpdateWithWhereUniqueWithoutUserInput | ScrapingSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ScrapingSessionUpdateManyWithWhereWithoutUserInput | ScrapingSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ScrapingSessionScalarWhereInput | ScrapingSessionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSessionsInput
    upsert?: UserUpsertWithoutSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSessionsInput, UserUpdateWithoutSessionsInput>, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type ScrapingSessionCreateNestedManyWithoutBankInput = {
    create?: XOR<ScrapingSessionCreateWithoutBankInput, ScrapingSessionUncheckedCreateWithoutBankInput> | ScrapingSessionCreateWithoutBankInput[] | ScrapingSessionUncheckedCreateWithoutBankInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutBankInput | ScrapingSessionCreateOrConnectWithoutBankInput[]
    createMany?: ScrapingSessionCreateManyBankInputEnvelope
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
  }

  export type ScrapingSessionUncheckedCreateNestedManyWithoutBankInput = {
    create?: XOR<ScrapingSessionCreateWithoutBankInput, ScrapingSessionUncheckedCreateWithoutBankInput> | ScrapingSessionCreateWithoutBankInput[] | ScrapingSessionUncheckedCreateWithoutBankInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutBankInput | ScrapingSessionCreateOrConnectWithoutBankInput[]
    createMany?: ScrapingSessionCreateManyBankInputEnvelope
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
  }

  export type ScrapingSessionUpdateManyWithoutBankNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutBankInput, ScrapingSessionUncheckedCreateWithoutBankInput> | ScrapingSessionCreateWithoutBankInput[] | ScrapingSessionUncheckedCreateWithoutBankInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutBankInput | ScrapingSessionCreateOrConnectWithoutBankInput[]
    upsert?: ScrapingSessionUpsertWithWhereUniqueWithoutBankInput | ScrapingSessionUpsertWithWhereUniqueWithoutBankInput[]
    createMany?: ScrapingSessionCreateManyBankInputEnvelope
    set?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    disconnect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    delete?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    update?: ScrapingSessionUpdateWithWhereUniqueWithoutBankInput | ScrapingSessionUpdateWithWhereUniqueWithoutBankInput[]
    updateMany?: ScrapingSessionUpdateManyWithWhereWithoutBankInput | ScrapingSessionUpdateManyWithWhereWithoutBankInput[]
    deleteMany?: ScrapingSessionScalarWhereInput | ScrapingSessionScalarWhereInput[]
  }

  export type ScrapingSessionUncheckedUpdateManyWithoutBankNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutBankInput, ScrapingSessionUncheckedCreateWithoutBankInput> | ScrapingSessionCreateWithoutBankInput[] | ScrapingSessionUncheckedCreateWithoutBankInput[]
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutBankInput | ScrapingSessionCreateOrConnectWithoutBankInput[]
    upsert?: ScrapingSessionUpsertWithWhereUniqueWithoutBankInput | ScrapingSessionUpsertWithWhereUniqueWithoutBankInput[]
    createMany?: ScrapingSessionCreateManyBankInputEnvelope
    set?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    disconnect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    delete?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    connect?: ScrapingSessionWhereUniqueInput | ScrapingSessionWhereUniqueInput[]
    update?: ScrapingSessionUpdateWithWhereUniqueWithoutBankInput | ScrapingSessionUpdateWithWhereUniqueWithoutBankInput[]
    updateMany?: ScrapingSessionUpdateManyWithWhereWithoutBankInput | ScrapingSessionUpdateManyWithWhereWithoutBankInput[]
    deleteMany?: ScrapingSessionScalarWhereInput | ScrapingSessionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutScrapingSessionsInput = {
    create?: XOR<UserCreateWithoutScrapingSessionsInput, UserUncheckedCreateWithoutScrapingSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutScrapingSessionsInput
    connect?: UserWhereUniqueInput
  }

  export type BankCreateNestedOneWithoutScrapingSessionsInput = {
    create?: XOR<BankCreateWithoutScrapingSessionsInput, BankUncheckedCreateWithoutScrapingSessionsInput>
    connectOrCreate?: BankCreateOrConnectWithoutScrapingSessionsInput
    connect?: BankWhereUniqueInput
  }

  export type SessionStepCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<SessionStepCreateWithoutScrapingSessionInput, SessionStepUncheckedCreateWithoutScrapingSessionInput> | SessionStepCreateWithoutScrapingSessionInput[] | SessionStepUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: SessionStepCreateOrConnectWithoutScrapingSessionInput | SessionStepCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: SessionStepCreateManyScrapingSessionInputEnvelope
    connect?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
  }

  export type ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<ScrapedTransactionCreateWithoutScrapingSessionInput, ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput> | ScrapedTransactionCreateWithoutScrapingSessionInput[] | ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput | ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: ScrapedTransactionCreateManyScrapingSessionInputEnvelope
    connect?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
  }

  export type ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<ScrapedBalanceCreateWithoutScrapingSessionInput, ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput> | ScrapedBalanceCreateWithoutScrapingSessionInput[] | ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput | ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: ScrapedBalanceCreateManyScrapingSessionInputEnvelope
    connect?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
  }

  export type BankMutationCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<BankMutationCreateWithoutScrapingSessionInput, BankMutationUncheckedCreateWithoutScrapingSessionInput> | BankMutationCreateWithoutScrapingSessionInput[] | BankMutationUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: BankMutationCreateOrConnectWithoutScrapingSessionInput | BankMutationCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: BankMutationCreateManyScrapingSessionInputEnvelope
    connect?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
  }

  export type SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<SessionStepCreateWithoutScrapingSessionInput, SessionStepUncheckedCreateWithoutScrapingSessionInput> | SessionStepCreateWithoutScrapingSessionInput[] | SessionStepUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: SessionStepCreateOrConnectWithoutScrapingSessionInput | SessionStepCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: SessionStepCreateManyScrapingSessionInputEnvelope
    connect?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
  }

  export type ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<ScrapedTransactionCreateWithoutScrapingSessionInput, ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput> | ScrapedTransactionCreateWithoutScrapingSessionInput[] | ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput | ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: ScrapedTransactionCreateManyScrapingSessionInputEnvelope
    connect?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
  }

  export type ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<ScrapedBalanceCreateWithoutScrapingSessionInput, ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput> | ScrapedBalanceCreateWithoutScrapingSessionInput[] | ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput | ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: ScrapedBalanceCreateManyScrapingSessionInputEnvelope
    connect?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
  }

  export type BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput = {
    create?: XOR<BankMutationCreateWithoutScrapingSessionInput, BankMutationUncheckedCreateWithoutScrapingSessionInput> | BankMutationCreateWithoutScrapingSessionInput[] | BankMutationUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: BankMutationCreateOrConnectWithoutScrapingSessionInput | BankMutationCreateOrConnectWithoutScrapingSessionInput[]
    createMany?: BankMutationCreateManyScrapingSessionInputEnvelope
    connect?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
  }

  export type EnumSessionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SessionStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutScrapingSessionsNestedInput = {
    create?: XOR<UserCreateWithoutScrapingSessionsInput, UserUncheckedCreateWithoutScrapingSessionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutScrapingSessionsInput
    upsert?: UserUpsertWithoutScrapingSessionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutScrapingSessionsInput, UserUpdateWithoutScrapingSessionsInput>, UserUncheckedUpdateWithoutScrapingSessionsInput>
  }

  export type BankUpdateOneWithoutScrapingSessionsNestedInput = {
    create?: XOR<BankCreateWithoutScrapingSessionsInput, BankUncheckedCreateWithoutScrapingSessionsInput>
    connectOrCreate?: BankCreateOrConnectWithoutScrapingSessionsInput
    upsert?: BankUpsertWithoutScrapingSessionsInput
    disconnect?: BankWhereInput | boolean
    delete?: BankWhereInput | boolean
    connect?: BankWhereUniqueInput
    update?: XOR<XOR<BankUpdateToOneWithWhereWithoutScrapingSessionsInput, BankUpdateWithoutScrapingSessionsInput>, BankUncheckedUpdateWithoutScrapingSessionsInput>
  }

  export type SessionStepUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<SessionStepCreateWithoutScrapingSessionInput, SessionStepUncheckedCreateWithoutScrapingSessionInput> | SessionStepCreateWithoutScrapingSessionInput[] | SessionStepUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: SessionStepCreateOrConnectWithoutScrapingSessionInput | SessionStepCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: SessionStepUpsertWithWhereUniqueWithoutScrapingSessionInput | SessionStepUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: SessionStepCreateManyScrapingSessionInputEnvelope
    set?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    disconnect?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    delete?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    connect?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    update?: SessionStepUpdateWithWhereUniqueWithoutScrapingSessionInput | SessionStepUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: SessionStepUpdateManyWithWhereWithoutScrapingSessionInput | SessionStepUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: SessionStepScalarWhereInput | SessionStepScalarWhereInput[]
  }

  export type ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<ScrapedTransactionCreateWithoutScrapingSessionInput, ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput> | ScrapedTransactionCreateWithoutScrapingSessionInput[] | ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput | ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: ScrapedTransactionUpsertWithWhereUniqueWithoutScrapingSessionInput | ScrapedTransactionUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: ScrapedTransactionCreateManyScrapingSessionInputEnvelope
    set?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    disconnect?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    delete?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    connect?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    update?: ScrapedTransactionUpdateWithWhereUniqueWithoutScrapingSessionInput | ScrapedTransactionUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: ScrapedTransactionUpdateManyWithWhereWithoutScrapingSessionInput | ScrapedTransactionUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: ScrapedTransactionScalarWhereInput | ScrapedTransactionScalarWhereInput[]
  }

  export type ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<ScrapedBalanceCreateWithoutScrapingSessionInput, ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput> | ScrapedBalanceCreateWithoutScrapingSessionInput[] | ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput | ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: ScrapedBalanceUpsertWithWhereUniqueWithoutScrapingSessionInput | ScrapedBalanceUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: ScrapedBalanceCreateManyScrapingSessionInputEnvelope
    set?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    disconnect?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    delete?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    connect?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    update?: ScrapedBalanceUpdateWithWhereUniqueWithoutScrapingSessionInput | ScrapedBalanceUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: ScrapedBalanceUpdateManyWithWhereWithoutScrapingSessionInput | ScrapedBalanceUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: ScrapedBalanceScalarWhereInput | ScrapedBalanceScalarWhereInput[]
  }

  export type BankMutationUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<BankMutationCreateWithoutScrapingSessionInput, BankMutationUncheckedCreateWithoutScrapingSessionInput> | BankMutationCreateWithoutScrapingSessionInput[] | BankMutationUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: BankMutationCreateOrConnectWithoutScrapingSessionInput | BankMutationCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: BankMutationUpsertWithWhereUniqueWithoutScrapingSessionInput | BankMutationUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: BankMutationCreateManyScrapingSessionInputEnvelope
    set?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    disconnect?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    delete?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    connect?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    update?: BankMutationUpdateWithWhereUniqueWithoutScrapingSessionInput | BankMutationUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: BankMutationUpdateManyWithWhereWithoutScrapingSessionInput | BankMutationUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: BankMutationScalarWhereInput | BankMutationScalarWhereInput[]
  }

  export type SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<SessionStepCreateWithoutScrapingSessionInput, SessionStepUncheckedCreateWithoutScrapingSessionInput> | SessionStepCreateWithoutScrapingSessionInput[] | SessionStepUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: SessionStepCreateOrConnectWithoutScrapingSessionInput | SessionStepCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: SessionStepUpsertWithWhereUniqueWithoutScrapingSessionInput | SessionStepUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: SessionStepCreateManyScrapingSessionInputEnvelope
    set?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    disconnect?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    delete?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    connect?: SessionStepWhereUniqueInput | SessionStepWhereUniqueInput[]
    update?: SessionStepUpdateWithWhereUniqueWithoutScrapingSessionInput | SessionStepUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: SessionStepUpdateManyWithWhereWithoutScrapingSessionInput | SessionStepUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: SessionStepScalarWhereInput | SessionStepScalarWhereInput[]
  }

  export type ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<ScrapedTransactionCreateWithoutScrapingSessionInput, ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput> | ScrapedTransactionCreateWithoutScrapingSessionInput[] | ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput | ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: ScrapedTransactionUpsertWithWhereUniqueWithoutScrapingSessionInput | ScrapedTransactionUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: ScrapedTransactionCreateManyScrapingSessionInputEnvelope
    set?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    disconnect?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    delete?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    connect?: ScrapedTransactionWhereUniqueInput | ScrapedTransactionWhereUniqueInput[]
    update?: ScrapedTransactionUpdateWithWhereUniqueWithoutScrapingSessionInput | ScrapedTransactionUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: ScrapedTransactionUpdateManyWithWhereWithoutScrapingSessionInput | ScrapedTransactionUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: ScrapedTransactionScalarWhereInput | ScrapedTransactionScalarWhereInput[]
  }

  export type ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<ScrapedBalanceCreateWithoutScrapingSessionInput, ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput> | ScrapedBalanceCreateWithoutScrapingSessionInput[] | ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput | ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: ScrapedBalanceUpsertWithWhereUniqueWithoutScrapingSessionInput | ScrapedBalanceUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: ScrapedBalanceCreateManyScrapingSessionInputEnvelope
    set?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    disconnect?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    delete?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    connect?: ScrapedBalanceWhereUniqueInput | ScrapedBalanceWhereUniqueInput[]
    update?: ScrapedBalanceUpdateWithWhereUniqueWithoutScrapingSessionInput | ScrapedBalanceUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: ScrapedBalanceUpdateManyWithWhereWithoutScrapingSessionInput | ScrapedBalanceUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: ScrapedBalanceScalarWhereInput | ScrapedBalanceScalarWhereInput[]
  }

  export type BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput = {
    create?: XOR<BankMutationCreateWithoutScrapingSessionInput, BankMutationUncheckedCreateWithoutScrapingSessionInput> | BankMutationCreateWithoutScrapingSessionInput[] | BankMutationUncheckedCreateWithoutScrapingSessionInput[]
    connectOrCreate?: BankMutationCreateOrConnectWithoutScrapingSessionInput | BankMutationCreateOrConnectWithoutScrapingSessionInput[]
    upsert?: BankMutationUpsertWithWhereUniqueWithoutScrapingSessionInput | BankMutationUpsertWithWhereUniqueWithoutScrapingSessionInput[]
    createMany?: BankMutationCreateManyScrapingSessionInputEnvelope
    set?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    disconnect?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    delete?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    connect?: BankMutationWhereUniqueInput | BankMutationWhereUniqueInput[]
    update?: BankMutationUpdateWithWhereUniqueWithoutScrapingSessionInput | BankMutationUpdateWithWhereUniqueWithoutScrapingSessionInput[]
    updateMany?: BankMutationUpdateManyWithWhereWithoutScrapingSessionInput | BankMutationUpdateManyWithWhereWithoutScrapingSessionInput[]
    deleteMany?: BankMutationScalarWhereInput | BankMutationScalarWhereInput[]
  }

  export type ScrapingSessionCreateNestedOneWithoutStepsInput = {
    create?: XOR<ScrapingSessionCreateWithoutStepsInput, ScrapingSessionUncheckedCreateWithoutStepsInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutStepsInput
    connect?: ScrapingSessionWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumStepStatusFieldUpdateOperationsInput = {
    set?: $Enums.StepStatus
  }

  export type ScrapingSessionUpdateOneRequiredWithoutStepsNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutStepsInput, ScrapingSessionUncheckedCreateWithoutStepsInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutStepsInput
    upsert?: ScrapingSessionUpsertWithoutStepsInput
    connect?: ScrapingSessionWhereUniqueInput
    update?: XOR<XOR<ScrapingSessionUpdateToOneWithWhereWithoutStepsInput, ScrapingSessionUpdateWithoutStepsInput>, ScrapingSessionUncheckedUpdateWithoutStepsInput>
  }

  export type ScrapingSessionCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<ScrapingSessionCreateWithoutTransactionsInput, ScrapingSessionUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutTransactionsInput
    connect?: ScrapingSessionWhereUniqueInput
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type ScrapingSessionUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutTransactionsInput, ScrapingSessionUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutTransactionsInput
    upsert?: ScrapingSessionUpsertWithoutTransactionsInput
    connect?: ScrapingSessionWhereUniqueInput
    update?: XOR<XOR<ScrapingSessionUpdateToOneWithWhereWithoutTransactionsInput, ScrapingSessionUpdateWithoutTransactionsInput>, ScrapingSessionUncheckedUpdateWithoutTransactionsInput>
  }

  export type ScrapingSessionCreateNestedOneWithoutBalancesInput = {
    create?: XOR<ScrapingSessionCreateWithoutBalancesInput, ScrapingSessionUncheckedCreateWithoutBalancesInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutBalancesInput
    connect?: ScrapingSessionWhereUniqueInput
  }

  export type ScrapingSessionUpdateOneRequiredWithoutBalancesNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutBalancesInput, ScrapingSessionUncheckedCreateWithoutBalancesInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutBalancesInput
    upsert?: ScrapingSessionUpsertWithoutBalancesInput
    connect?: ScrapingSessionWhereUniqueInput
    update?: XOR<XOR<ScrapingSessionUpdateToOneWithWhereWithoutBalancesInput, ScrapingSessionUpdateWithoutBalancesInput>, ScrapingSessionUncheckedUpdateWithoutBalancesInput>
  }

  export type ScrapingSessionCreateNestedOneWithoutMutationsInput = {
    create?: XOR<ScrapingSessionCreateWithoutMutationsInput, ScrapingSessionUncheckedCreateWithoutMutationsInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutMutationsInput
    connect?: ScrapingSessionWhereUniqueInput
  }

  export type EnumMutationTypeFieldUpdateOperationsInput = {
    set?: $Enums.MutationType
  }

  export type EnumMutationStatusFieldUpdateOperationsInput = {
    set?: $Enums.MutationStatus
  }

  export type ScrapingSessionUpdateOneRequiredWithoutMutationsNestedInput = {
    create?: XOR<ScrapingSessionCreateWithoutMutationsInput, ScrapingSessionUncheckedCreateWithoutMutationsInput>
    connectOrCreate?: ScrapingSessionCreateOrConnectWithoutMutationsInput
    upsert?: ScrapingSessionUpsertWithoutMutationsInput
    connect?: ScrapingSessionWhereUniqueInput
    update?: XOR<XOR<ScrapingSessionUpdateToOneWithWhereWithoutMutationsInput, ScrapingSessionUpdateWithoutMutationsInput>, ScrapingSessionUncheckedUpdateWithoutMutationsInput>
  }

  export type EnumReportFormatFieldUpdateOperationsInput = {
    set?: $Enums.ReportFormat
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WebhookConfigCreateeventsInput = {
    set: string[]
  }

  export type WebhookConfigUpdateeventsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionStatus | EnumSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSessionStatusFilter<$PrismaModel> | $Enums.SessionStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionStatus | EnumSessionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SessionStatus[] | ListEnumSessionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SessionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSessionStatusFilter<$PrismaModel>
    _max?: NestedEnumSessionStatusFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumStepStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.StepStatus | EnumStepStatusFieldRefInput<$PrismaModel>
    in?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStepStatusFilter<$PrismaModel> | $Enums.StepStatus
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumStepStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StepStatus | EnumStepStatusFieldRefInput<$PrismaModel>
    in?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.StepStatus[] | ListEnumStepStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumStepStatusWithAggregatesFilter<$PrismaModel> | $Enums.StepStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStepStatusFilter<$PrismaModel>
    _max?: NestedEnumStepStatusFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumMutationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationType | EnumMutationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationTypeFilter<$PrismaModel> | $Enums.MutationType
  }

  export type NestedEnumMutationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationStatus | EnumMutationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationStatusFilter<$PrismaModel> | $Enums.MutationStatus
  }

  export type NestedEnumMutationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationType | EnumMutationTypeFieldRefInput<$PrismaModel>
    in?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationType[] | ListEnumMutationTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationTypeWithAggregatesFilter<$PrismaModel> | $Enums.MutationType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMutationTypeFilter<$PrismaModel>
    _max?: NestedEnumMutationTypeFilter<$PrismaModel>
  }

  export type NestedEnumMutationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MutationStatus | EnumMutationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.MutationStatus[] | ListEnumMutationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumMutationStatusWithAggregatesFilter<$PrismaModel> | $Enums.MutationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumMutationStatusFilter<$PrismaModel>
    _max?: NestedEnumMutationStatusFilter<$PrismaModel>
  }

  export type NestedEnumReportFormatFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportFormat | EnumReportFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumReportFormatFilter<$PrismaModel> | $Enums.ReportFormat
  }

  export type NestedEnumReportFormatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportFormat | EnumReportFormatFieldRefInput<$PrismaModel>
    in?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportFormat[] | ListEnumReportFormatFieldRefInput<$PrismaModel>
    not?: NestedEnumReportFormatWithAggregatesFilter<$PrismaModel> | $Enums.ReportFormat
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportFormatFilter<$PrismaModel>
    _max?: NestedEnumReportFormatFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type SessionCreateWithoutUserInput = {
    id?: string
    token: string
    refreshToken?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionUncheckedCreateWithoutUserInput = {
    id?: string
    token: string
    refreshToken?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type SessionCreateOrConnectWithoutUserInput = {
    where: SessionWhereUniqueInput
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionCreateManyUserInputEnvelope = {
    data: SessionCreateManyUserInput | SessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ScrapingSessionCreateWithoutUserInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    bank?: BankCreateNestedOneWithoutScrapingSessionsInput
    steps?: SessionStepCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateWithoutUserInput = {
    id?: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    steps?: SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionCreateOrConnectWithoutUserInput = {
    where: ScrapingSessionWhereUniqueInput
    create: XOR<ScrapingSessionCreateWithoutUserInput, ScrapingSessionUncheckedCreateWithoutUserInput>
  }

  export type ScrapingSessionCreateManyUserInputEnvelope = {
    data: ScrapingSessionCreateManyUserInput | ScrapingSessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SessionUpsertWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    update: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
    create: XOR<SessionCreateWithoutUserInput, SessionUncheckedCreateWithoutUserInput>
  }

  export type SessionUpdateWithWhereUniqueWithoutUserInput = {
    where: SessionWhereUniqueInput
    data: XOR<SessionUpdateWithoutUserInput, SessionUncheckedUpdateWithoutUserInput>
  }

  export type SessionUpdateManyWithWhereWithoutUserInput = {
    where: SessionScalarWhereInput
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyWithoutUserInput>
  }

  export type SessionScalarWhereInput = {
    AND?: SessionScalarWhereInput | SessionScalarWhereInput[]
    OR?: SessionScalarWhereInput[]
    NOT?: SessionScalarWhereInput | SessionScalarWhereInput[]
    id?: StringFilter<"Session"> | string
    userId?: StringFilter<"Session"> | string
    token?: StringFilter<"Session"> | string
    refreshToken?: StringNullableFilter<"Session"> | string | null
    ipAddress?: StringNullableFilter<"Session"> | string | null
    userAgent?: StringNullableFilter<"Session"> | string | null
    expiresAt?: DateTimeFilter<"Session"> | Date | string
    createdAt?: DateTimeFilter<"Session"> | Date | string
  }

  export type ScrapingSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: ScrapingSessionWhereUniqueInput
    update: XOR<ScrapingSessionUpdateWithoutUserInput, ScrapingSessionUncheckedUpdateWithoutUserInput>
    create: XOR<ScrapingSessionCreateWithoutUserInput, ScrapingSessionUncheckedCreateWithoutUserInput>
  }

  export type ScrapingSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: ScrapingSessionWhereUniqueInput
    data: XOR<ScrapingSessionUpdateWithoutUserInput, ScrapingSessionUncheckedUpdateWithoutUserInput>
  }

  export type ScrapingSessionUpdateManyWithWhereWithoutUserInput = {
    where: ScrapingSessionScalarWhereInput
    data: XOR<ScrapingSessionUpdateManyMutationInput, ScrapingSessionUncheckedUpdateManyWithoutUserInput>
  }

  export type ScrapingSessionScalarWhereInput = {
    AND?: ScrapingSessionScalarWhereInput | ScrapingSessionScalarWhereInput[]
    OR?: ScrapingSessionScalarWhereInput[]
    NOT?: ScrapingSessionScalarWhereInput | ScrapingSessionScalarWhereInput[]
    id?: StringFilter<"ScrapingSession"> | string
    userId?: StringFilter<"ScrapingSession"> | string
    bankId?: StringNullableFilter<"ScrapingSession"> | string | null
    status?: EnumSessionStatusFilter<"ScrapingSession"> | $Enums.SessionStatus
    currentStep?: StringNullableFilter<"ScrapingSession"> | string | null
    browserSessionId?: StringNullableFilter<"ScrapingSession"> | string | null
    cookies?: JsonNullableFilter<"ScrapingSession">
    encryptedUsername?: StringNullableFilter<"ScrapingSession"> | string | null
    encryptedPassword?: StringNullableFilter<"ScrapingSession"> | string | null
    encryptedPin?: StringNullableFilter<"ScrapingSession"> | string | null
    scrapingConfig?: JsonNullableFilter<"ScrapingSession">
    scrapedData?: JsonNullableFilter<"ScrapingSession">
    reportUrl?: StringNullableFilter<"ScrapingSession"> | string | null
    mutationData?: JsonNullableFilter<"ScrapingSession">
    mutationResult?: JsonNullableFilter<"ScrapingSession">
    errorMessage?: StringNullableFilter<"ScrapingSession"> | string | null
    errorStep?: StringNullableFilter<"ScrapingSession"> | string | null
    expiresAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    startedAt?: DateTimeNullableFilter<"ScrapingSession"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"ScrapingSession"> | Date | string | null
    createdAt?: DateTimeFilter<"ScrapingSession"> | Date | string
    updatedAt?: DateTimeFilter<"ScrapingSession"> | Date | string
  }

  export type UserCreateWithoutSessionsInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    scrapingSessions?: ScrapingSessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    scrapingSessions?: ScrapingSessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
  }

  export type UserUpsertWithoutSessionsInput = {
    update: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
    create: XOR<UserCreateWithoutSessionsInput, UserUncheckedCreateWithoutSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSessionsInput, UserUncheckedUpdateWithoutSessionsInput>
  }

  export type UserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSessions?: ScrapingSessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scrapingSessions?: ScrapingSessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ScrapingSessionCreateWithoutBankInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutScrapingSessionsInput
    steps?: SessionStepCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateWithoutBankInput = {
    id?: string
    userId: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    steps?: SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionCreateOrConnectWithoutBankInput = {
    where: ScrapingSessionWhereUniqueInput
    create: XOR<ScrapingSessionCreateWithoutBankInput, ScrapingSessionUncheckedCreateWithoutBankInput>
  }

  export type ScrapingSessionCreateManyBankInputEnvelope = {
    data: ScrapingSessionCreateManyBankInput | ScrapingSessionCreateManyBankInput[]
    skipDuplicates?: boolean
  }

  export type ScrapingSessionUpsertWithWhereUniqueWithoutBankInput = {
    where: ScrapingSessionWhereUniqueInput
    update: XOR<ScrapingSessionUpdateWithoutBankInput, ScrapingSessionUncheckedUpdateWithoutBankInput>
    create: XOR<ScrapingSessionCreateWithoutBankInput, ScrapingSessionUncheckedCreateWithoutBankInput>
  }

  export type ScrapingSessionUpdateWithWhereUniqueWithoutBankInput = {
    where: ScrapingSessionWhereUniqueInput
    data: XOR<ScrapingSessionUpdateWithoutBankInput, ScrapingSessionUncheckedUpdateWithoutBankInput>
  }

  export type ScrapingSessionUpdateManyWithWhereWithoutBankInput = {
    where: ScrapingSessionScalarWhereInput
    data: XOR<ScrapingSessionUpdateManyMutationInput, ScrapingSessionUncheckedUpdateManyWithoutBankInput>
  }

  export type UserCreateWithoutScrapingSessionsInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sessions?: SessionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutScrapingSessionsInput = {
    id?: string
    email: string
    password: string
    name?: string | null
    role?: $Enums.UserRole
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sessions?: SessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutScrapingSessionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutScrapingSessionsInput, UserUncheckedCreateWithoutScrapingSessionsInput>
  }

  export type BankCreateWithoutScrapingSessionsInput = {
    id?: string
    code: string
    name: string
    logoUrl?: string | null
    loginUrl: string
    baseUrl: string
    selectors: JsonNullValueInput | InputJsonValue
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BankUncheckedCreateWithoutScrapingSessionsInput = {
    id?: string
    code: string
    name: string
    logoUrl?: string | null
    loginUrl: string
    baseUrl: string
    selectors: JsonNullValueInput | InputJsonValue
    supportsBalance?: boolean
    supportsTransactions?: boolean
    supportsMutation?: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BankCreateOrConnectWithoutScrapingSessionsInput = {
    where: BankWhereUniqueInput
    create: XOR<BankCreateWithoutScrapingSessionsInput, BankUncheckedCreateWithoutScrapingSessionsInput>
  }

  export type SessionStepCreateWithoutScrapingSessionInput = {
    id?: string
    stepName: string
    stepOrder: number
    status?: $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SessionStepUncheckedCreateWithoutScrapingSessionInput = {
    id?: string
    stepName: string
    stepOrder: number
    status?: $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SessionStepCreateOrConnectWithoutScrapingSessionInput = {
    where: SessionStepWhereUniqueInput
    create: XOR<SessionStepCreateWithoutScrapingSessionInput, SessionStepUncheckedCreateWithoutScrapingSessionInput>
  }

  export type SessionStepCreateManyScrapingSessionInputEnvelope = {
    data: SessionStepCreateManyScrapingSessionInput | SessionStepCreateManyScrapingSessionInput[]
    skipDuplicates?: boolean
  }

  export type ScrapedTransactionCreateWithoutScrapingSessionInput = {
    id?: string
    transactionDate: Date | string
    postingDate?: Date | string | null
    description: string
    amount: Decimal | DecimalJsLike | number | string
    type: string
    balance?: Decimal | DecimalJsLike | number | string | null
    referenceNumber?: string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput = {
    id?: string
    transactionDate: Date | string
    postingDate?: Date | string | null
    description: string
    amount: Decimal | DecimalJsLike | number | string
    type: string
    balance?: Decimal | DecimalJsLike | number | string | null
    referenceNumber?: string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ScrapedTransactionCreateOrConnectWithoutScrapingSessionInput = {
    where: ScrapedTransactionWhereUniqueInput
    create: XOR<ScrapedTransactionCreateWithoutScrapingSessionInput, ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput>
  }

  export type ScrapedTransactionCreateManyScrapingSessionInputEnvelope = {
    data: ScrapedTransactionCreateManyScrapingSessionInput | ScrapedTransactionCreateManyScrapingSessionInput[]
    skipDuplicates?: boolean
  }

  export type ScrapedBalanceCreateWithoutScrapingSessionInput = {
    id?: string
    accountNumber?: string | null
    accountName?: string | null
    balance: Decimal | DecimalJsLike | number | string
    availableBalance?: Decimal | DecimalJsLike | number | string | null
    currency?: string
    scrapedAt?: Date | string
  }

  export type ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput = {
    id?: string
    accountNumber?: string | null
    accountName?: string | null
    balance: Decimal | DecimalJsLike | number | string
    availableBalance?: Decimal | DecimalJsLike | number | string | null
    currency?: string
    scrapedAt?: Date | string
  }

  export type ScrapedBalanceCreateOrConnectWithoutScrapingSessionInput = {
    where: ScrapedBalanceWhereUniqueInput
    create: XOR<ScrapedBalanceCreateWithoutScrapingSessionInput, ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput>
  }

  export type ScrapedBalanceCreateManyScrapingSessionInputEnvelope = {
    data: ScrapedBalanceCreateManyScrapingSessionInput | ScrapedBalanceCreateManyScrapingSessionInput[]
    skipDuplicates?: boolean
  }

  export type BankMutationCreateWithoutScrapingSessionInput = {
    id?: string
    type: $Enums.MutationType
    status?: $Enums.MutationStatus
    fromAccount?: string | null
    toAccount?: string | null
    toBankCode?: string | null
    toAccountName?: string | null
    amount: Decimal | DecimalJsLike | number | string
    description?: string | null
    referenceNumber?: string | null
    otpRequired?: boolean
    otpCode?: string | null
    transactionId?: string | null
    receiptUrl?: string | null
    errorMessage?: string | null
    submittedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BankMutationUncheckedCreateWithoutScrapingSessionInput = {
    id?: string
    type: $Enums.MutationType
    status?: $Enums.MutationStatus
    fromAccount?: string | null
    toAccount?: string | null
    toBankCode?: string | null
    toAccountName?: string | null
    amount: Decimal | DecimalJsLike | number | string
    description?: string | null
    referenceNumber?: string | null
    otpRequired?: boolean
    otpCode?: string | null
    transactionId?: string | null
    receiptUrl?: string | null
    errorMessage?: string | null
    submittedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BankMutationCreateOrConnectWithoutScrapingSessionInput = {
    where: BankMutationWhereUniqueInput
    create: XOR<BankMutationCreateWithoutScrapingSessionInput, BankMutationUncheckedCreateWithoutScrapingSessionInput>
  }

  export type BankMutationCreateManyScrapingSessionInputEnvelope = {
    data: BankMutationCreateManyScrapingSessionInput | BankMutationCreateManyScrapingSessionInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutScrapingSessionsInput = {
    update: XOR<UserUpdateWithoutScrapingSessionsInput, UserUncheckedUpdateWithoutScrapingSessionsInput>
    create: XOR<UserCreateWithoutScrapingSessionsInput, UserUncheckedCreateWithoutScrapingSessionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutScrapingSessionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutScrapingSessionsInput, UserUncheckedUpdateWithoutScrapingSessionsInput>
  }

  export type UserUpdateWithoutScrapingSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutScrapingSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    name?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: SessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type BankUpsertWithoutScrapingSessionsInput = {
    update: XOR<BankUpdateWithoutScrapingSessionsInput, BankUncheckedUpdateWithoutScrapingSessionsInput>
    create: XOR<BankCreateWithoutScrapingSessionsInput, BankUncheckedCreateWithoutScrapingSessionsInput>
    where?: BankWhereInput
  }

  export type BankUpdateToOneWithWhereWithoutScrapingSessionsInput = {
    where?: BankWhereInput
    data: XOR<BankUpdateWithoutScrapingSessionsInput, BankUncheckedUpdateWithoutScrapingSessionsInput>
  }

  export type BankUpdateWithoutScrapingSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    loginUrl?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    selectors?: JsonNullValueInput | InputJsonValue
    supportsBalance?: BoolFieldUpdateOperationsInput | boolean
    supportsTransactions?: BoolFieldUpdateOperationsInput | boolean
    supportsMutation?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankUncheckedUpdateWithoutScrapingSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    loginUrl?: StringFieldUpdateOperationsInput | string
    baseUrl?: StringFieldUpdateOperationsInput | string
    selectors?: JsonNullValueInput | InputJsonValue
    supportsBalance?: BoolFieldUpdateOperationsInput | boolean
    supportsTransactions?: BoolFieldUpdateOperationsInput | boolean
    supportsMutation?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepUpsertWithWhereUniqueWithoutScrapingSessionInput = {
    where: SessionStepWhereUniqueInput
    update: XOR<SessionStepUpdateWithoutScrapingSessionInput, SessionStepUncheckedUpdateWithoutScrapingSessionInput>
    create: XOR<SessionStepCreateWithoutScrapingSessionInput, SessionStepUncheckedCreateWithoutScrapingSessionInput>
  }

  export type SessionStepUpdateWithWhereUniqueWithoutScrapingSessionInput = {
    where: SessionStepWhereUniqueInput
    data: XOR<SessionStepUpdateWithoutScrapingSessionInput, SessionStepUncheckedUpdateWithoutScrapingSessionInput>
  }

  export type SessionStepUpdateManyWithWhereWithoutScrapingSessionInput = {
    where: SessionStepScalarWhereInput
    data: XOR<SessionStepUpdateManyMutationInput, SessionStepUncheckedUpdateManyWithoutScrapingSessionInput>
  }

  export type SessionStepScalarWhereInput = {
    AND?: SessionStepScalarWhereInput | SessionStepScalarWhereInput[]
    OR?: SessionStepScalarWhereInput[]
    NOT?: SessionStepScalarWhereInput | SessionStepScalarWhereInput[]
    id?: StringFilter<"SessionStep"> | string
    scrapingSessionId?: StringFilter<"SessionStep"> | string
    stepName?: StringFilter<"SessionStep"> | string
    stepOrder?: IntFilter<"SessionStep"> | number
    status?: EnumStepStatusFilter<"SessionStep"> | $Enums.StepStatus
    inputData?: JsonNullableFilter<"SessionStep">
    outputData?: JsonNullableFilter<"SessionStep">
    errorMessage?: StringNullableFilter<"SessionStep"> | string | null
    startedAt?: DateTimeNullableFilter<"SessionStep"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"SessionStep"> | Date | string | null
    createdAt?: DateTimeFilter<"SessionStep"> | Date | string
  }

  export type ScrapedTransactionUpsertWithWhereUniqueWithoutScrapingSessionInput = {
    where: ScrapedTransactionWhereUniqueInput
    update: XOR<ScrapedTransactionUpdateWithoutScrapingSessionInput, ScrapedTransactionUncheckedUpdateWithoutScrapingSessionInput>
    create: XOR<ScrapedTransactionCreateWithoutScrapingSessionInput, ScrapedTransactionUncheckedCreateWithoutScrapingSessionInput>
  }

  export type ScrapedTransactionUpdateWithWhereUniqueWithoutScrapingSessionInput = {
    where: ScrapedTransactionWhereUniqueInput
    data: XOR<ScrapedTransactionUpdateWithoutScrapingSessionInput, ScrapedTransactionUncheckedUpdateWithoutScrapingSessionInput>
  }

  export type ScrapedTransactionUpdateManyWithWhereWithoutScrapingSessionInput = {
    where: ScrapedTransactionScalarWhereInput
    data: XOR<ScrapedTransactionUpdateManyMutationInput, ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionInput>
  }

  export type ScrapedTransactionScalarWhereInput = {
    AND?: ScrapedTransactionScalarWhereInput | ScrapedTransactionScalarWhereInput[]
    OR?: ScrapedTransactionScalarWhereInput[]
    NOT?: ScrapedTransactionScalarWhereInput | ScrapedTransactionScalarWhereInput[]
    id?: StringFilter<"ScrapedTransaction"> | string
    scrapingSessionId?: StringFilter<"ScrapedTransaction"> | string
    transactionDate?: DateTimeFilter<"ScrapedTransaction"> | Date | string
    postingDate?: DateTimeNullableFilter<"ScrapedTransaction"> | Date | string | null
    description?: StringFilter<"ScrapedTransaction"> | string
    amount?: DecimalFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string
    type?: StringFilter<"ScrapedTransaction"> | string
    balance?: DecimalNullableFilter<"ScrapedTransaction"> | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: StringNullableFilter<"ScrapedTransaction"> | string | null
    rawData?: JsonNullableFilter<"ScrapedTransaction">
    createdAt?: DateTimeFilter<"ScrapedTransaction"> | Date | string
  }

  export type ScrapedBalanceUpsertWithWhereUniqueWithoutScrapingSessionInput = {
    where: ScrapedBalanceWhereUniqueInput
    update: XOR<ScrapedBalanceUpdateWithoutScrapingSessionInput, ScrapedBalanceUncheckedUpdateWithoutScrapingSessionInput>
    create: XOR<ScrapedBalanceCreateWithoutScrapingSessionInput, ScrapedBalanceUncheckedCreateWithoutScrapingSessionInput>
  }

  export type ScrapedBalanceUpdateWithWhereUniqueWithoutScrapingSessionInput = {
    where: ScrapedBalanceWhereUniqueInput
    data: XOR<ScrapedBalanceUpdateWithoutScrapingSessionInput, ScrapedBalanceUncheckedUpdateWithoutScrapingSessionInput>
  }

  export type ScrapedBalanceUpdateManyWithWhereWithoutScrapingSessionInput = {
    where: ScrapedBalanceScalarWhereInput
    data: XOR<ScrapedBalanceUpdateManyMutationInput, ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionInput>
  }

  export type ScrapedBalanceScalarWhereInput = {
    AND?: ScrapedBalanceScalarWhereInput | ScrapedBalanceScalarWhereInput[]
    OR?: ScrapedBalanceScalarWhereInput[]
    NOT?: ScrapedBalanceScalarWhereInput | ScrapedBalanceScalarWhereInput[]
    id?: StringFilter<"ScrapedBalance"> | string
    scrapingSessionId?: StringFilter<"ScrapedBalance"> | string
    accountNumber?: StringNullableFilter<"ScrapedBalance"> | string | null
    accountName?: StringNullableFilter<"ScrapedBalance"> | string | null
    balance?: DecimalFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string
    availableBalance?: DecimalNullableFilter<"ScrapedBalance"> | Decimal | DecimalJsLike | number | string | null
    currency?: StringFilter<"ScrapedBalance"> | string
    scrapedAt?: DateTimeFilter<"ScrapedBalance"> | Date | string
  }

  export type BankMutationUpsertWithWhereUniqueWithoutScrapingSessionInput = {
    where: BankMutationWhereUniqueInput
    update: XOR<BankMutationUpdateWithoutScrapingSessionInput, BankMutationUncheckedUpdateWithoutScrapingSessionInput>
    create: XOR<BankMutationCreateWithoutScrapingSessionInput, BankMutationUncheckedCreateWithoutScrapingSessionInput>
  }

  export type BankMutationUpdateWithWhereUniqueWithoutScrapingSessionInput = {
    where: BankMutationWhereUniqueInput
    data: XOR<BankMutationUpdateWithoutScrapingSessionInput, BankMutationUncheckedUpdateWithoutScrapingSessionInput>
  }

  export type BankMutationUpdateManyWithWhereWithoutScrapingSessionInput = {
    where: BankMutationScalarWhereInput
    data: XOR<BankMutationUpdateManyMutationInput, BankMutationUncheckedUpdateManyWithoutScrapingSessionInput>
  }

  export type BankMutationScalarWhereInput = {
    AND?: BankMutationScalarWhereInput | BankMutationScalarWhereInput[]
    OR?: BankMutationScalarWhereInput[]
    NOT?: BankMutationScalarWhereInput | BankMutationScalarWhereInput[]
    id?: StringFilter<"BankMutation"> | string
    scrapingSessionId?: StringFilter<"BankMutation"> | string
    type?: EnumMutationTypeFilter<"BankMutation"> | $Enums.MutationType
    status?: EnumMutationStatusFilter<"BankMutation"> | $Enums.MutationStatus
    fromAccount?: StringNullableFilter<"BankMutation"> | string | null
    toAccount?: StringNullableFilter<"BankMutation"> | string | null
    toBankCode?: StringNullableFilter<"BankMutation"> | string | null
    toAccountName?: StringNullableFilter<"BankMutation"> | string | null
    amount?: DecimalFilter<"BankMutation"> | Decimal | DecimalJsLike | number | string
    description?: StringNullableFilter<"BankMutation"> | string | null
    referenceNumber?: StringNullableFilter<"BankMutation"> | string | null
    otpRequired?: BoolFilter<"BankMutation"> | boolean
    otpCode?: StringNullableFilter<"BankMutation"> | string | null
    transactionId?: StringNullableFilter<"BankMutation"> | string | null
    receiptUrl?: StringNullableFilter<"BankMutation"> | string | null
    errorMessage?: StringNullableFilter<"BankMutation"> | string | null
    submittedAt?: DateTimeNullableFilter<"BankMutation"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"BankMutation"> | Date | string | null
    createdAt?: DateTimeFilter<"BankMutation"> | Date | string
  }

  export type ScrapingSessionCreateWithoutStepsInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutScrapingSessionsInput
    bank?: BankCreateNestedOneWithoutScrapingSessionsInput
    transactions?: ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateWithoutStepsInput = {
    id?: string
    userId: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    transactions?: ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionCreateOrConnectWithoutStepsInput = {
    where: ScrapingSessionWhereUniqueInput
    create: XOR<ScrapingSessionCreateWithoutStepsInput, ScrapingSessionUncheckedCreateWithoutStepsInput>
  }

  export type ScrapingSessionUpsertWithoutStepsInput = {
    update: XOR<ScrapingSessionUpdateWithoutStepsInput, ScrapingSessionUncheckedUpdateWithoutStepsInput>
    create: XOR<ScrapingSessionCreateWithoutStepsInput, ScrapingSessionUncheckedCreateWithoutStepsInput>
    where?: ScrapingSessionWhereInput
  }

  export type ScrapingSessionUpdateToOneWithWhereWithoutStepsInput = {
    where?: ScrapingSessionWhereInput
    data: XOR<ScrapingSessionUpdateWithoutStepsInput, ScrapingSessionUncheckedUpdateWithoutStepsInput>
  }

  export type ScrapingSessionUpdateWithoutStepsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutScrapingSessionsNestedInput
    bank?: BankUpdateOneWithoutScrapingSessionsNestedInput
    transactions?: ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateWithoutStepsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transactions?: ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionCreateWithoutTransactionsInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutScrapingSessionsInput
    bank?: BankCreateNestedOneWithoutScrapingSessionsInput
    steps?: SessionStepCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateWithoutTransactionsInput = {
    id?: string
    userId: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    steps?: SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionCreateOrConnectWithoutTransactionsInput = {
    where: ScrapingSessionWhereUniqueInput
    create: XOR<ScrapingSessionCreateWithoutTransactionsInput, ScrapingSessionUncheckedCreateWithoutTransactionsInput>
  }

  export type ScrapingSessionUpsertWithoutTransactionsInput = {
    update: XOR<ScrapingSessionUpdateWithoutTransactionsInput, ScrapingSessionUncheckedUpdateWithoutTransactionsInput>
    create: XOR<ScrapingSessionCreateWithoutTransactionsInput, ScrapingSessionUncheckedCreateWithoutTransactionsInput>
    where?: ScrapingSessionWhereInput
  }

  export type ScrapingSessionUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: ScrapingSessionWhereInput
    data: XOR<ScrapingSessionUpdateWithoutTransactionsInput, ScrapingSessionUncheckedUpdateWithoutTransactionsInput>
  }

  export type ScrapingSessionUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutScrapingSessionsNestedInput
    bank?: BankUpdateOneWithoutScrapingSessionsNestedInput
    steps?: SessionStepUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionCreateWithoutBalancesInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutScrapingSessionsInput
    bank?: BankCreateNestedOneWithoutScrapingSessionsInput
    steps?: SessionStepCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateWithoutBalancesInput = {
    id?: string
    userId: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    steps?: SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput
    mutations?: BankMutationUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionCreateOrConnectWithoutBalancesInput = {
    where: ScrapingSessionWhereUniqueInput
    create: XOR<ScrapingSessionCreateWithoutBalancesInput, ScrapingSessionUncheckedCreateWithoutBalancesInput>
  }

  export type ScrapingSessionUpsertWithoutBalancesInput = {
    update: XOR<ScrapingSessionUpdateWithoutBalancesInput, ScrapingSessionUncheckedUpdateWithoutBalancesInput>
    create: XOR<ScrapingSessionCreateWithoutBalancesInput, ScrapingSessionUncheckedCreateWithoutBalancesInput>
    where?: ScrapingSessionWhereInput
  }

  export type ScrapingSessionUpdateToOneWithWhereWithoutBalancesInput = {
    where?: ScrapingSessionWhereInput
    data: XOR<ScrapingSessionUpdateWithoutBalancesInput, ScrapingSessionUncheckedUpdateWithoutBalancesInput>
  }

  export type ScrapingSessionUpdateWithoutBalancesInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutScrapingSessionsNestedInput
    bank?: BankUpdateOneWithoutScrapingSessionsNestedInput
    steps?: SessionStepUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateWithoutBalancesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionCreateWithoutMutationsInput = {
    id?: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutScrapingSessionsInput
    bank?: BankCreateNestedOneWithoutScrapingSessionsInput
    steps?: SessionStepCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionUncheckedCreateWithoutMutationsInput = {
    id?: string
    userId: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    steps?: SessionStepUncheckedCreateNestedManyWithoutScrapingSessionInput
    transactions?: ScrapedTransactionUncheckedCreateNestedManyWithoutScrapingSessionInput
    balances?: ScrapedBalanceUncheckedCreateNestedManyWithoutScrapingSessionInput
  }

  export type ScrapingSessionCreateOrConnectWithoutMutationsInput = {
    where: ScrapingSessionWhereUniqueInput
    create: XOR<ScrapingSessionCreateWithoutMutationsInput, ScrapingSessionUncheckedCreateWithoutMutationsInput>
  }

  export type ScrapingSessionUpsertWithoutMutationsInput = {
    update: XOR<ScrapingSessionUpdateWithoutMutationsInput, ScrapingSessionUncheckedUpdateWithoutMutationsInput>
    create: XOR<ScrapingSessionCreateWithoutMutationsInput, ScrapingSessionUncheckedCreateWithoutMutationsInput>
    where?: ScrapingSessionWhereInput
  }

  export type ScrapingSessionUpdateToOneWithWhereWithoutMutationsInput = {
    where?: ScrapingSessionWhereInput
    data: XOR<ScrapingSessionUpdateWithoutMutationsInput, ScrapingSessionUncheckedUpdateWithoutMutationsInput>
  }

  export type ScrapingSessionUpdateWithoutMutationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutScrapingSessionsNestedInput
    bank?: BankUpdateOneWithoutScrapingSessionsNestedInput
    steps?: SessionStepUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateWithoutMutationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type SessionCreateManyUserInput = {
    id?: string
    token: string
    refreshToken?: string | null
    ipAddress?: string | null
    userAgent?: string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type ScrapingSessionCreateManyUserInput = {
    id?: string
    bankId?: string | null
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapingSessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bank?: BankUpdateOneWithoutScrapingSessionsNestedInput
    steps?: SessionStepUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    bankId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapingSessionCreateManyBankInput = {
    id?: string
    userId: string
    status?: $Enums.SessionStatus
    currentStep?: string | null
    browserSessionId?: string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: string | null
    encryptedPassword?: string | null
    encryptedPin?: string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    errorStep?: string | null
    expiresAt?: Date | string
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ScrapingSessionUpdateWithoutBankInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutScrapingSessionsNestedInput
    steps?: SessionStepUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateWithoutBankInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    steps?: SessionStepUncheckedUpdateManyWithoutScrapingSessionNestedInput
    transactions?: ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionNestedInput
    balances?: ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionNestedInput
    mutations?: BankMutationUncheckedUpdateManyWithoutScrapingSessionNestedInput
  }

  export type ScrapingSessionUncheckedUpdateManyWithoutBankInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumSessionStatusFieldUpdateOperationsInput | $Enums.SessionStatus
    currentStep?: NullableStringFieldUpdateOperationsInput | string | null
    browserSessionId?: NullableStringFieldUpdateOperationsInput | string | null
    cookies?: NullableJsonNullValueInput | InputJsonValue
    encryptedUsername?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPassword?: NullableStringFieldUpdateOperationsInput | string | null
    encryptedPin?: NullableStringFieldUpdateOperationsInput | string | null
    scrapingConfig?: NullableJsonNullValueInput | InputJsonValue
    scrapedData?: NullableJsonNullValueInput | InputJsonValue
    reportUrl?: NullableStringFieldUpdateOperationsInput | string | null
    mutationData?: NullableJsonNullValueInput | InputJsonValue
    mutationResult?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    errorStep?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepCreateManyScrapingSessionInput = {
    id?: string
    stepName: string
    stepOrder: number
    status?: $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: string | null
    startedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ScrapedTransactionCreateManyScrapingSessionInput = {
    id?: string
    transactionDate: Date | string
    postingDate?: Date | string | null
    description: string
    amount: Decimal | DecimalJsLike | number | string
    type: string
    balance?: Decimal | DecimalJsLike | number | string | null
    referenceNumber?: string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ScrapedBalanceCreateManyScrapingSessionInput = {
    id?: string
    accountNumber?: string | null
    accountName?: string | null
    balance: Decimal | DecimalJsLike | number | string
    availableBalance?: Decimal | DecimalJsLike | number | string | null
    currency?: string
    scrapedAt?: Date | string
  }

  export type BankMutationCreateManyScrapingSessionInput = {
    id?: string
    type: $Enums.MutationType
    status?: $Enums.MutationStatus
    fromAccount?: string | null
    toAccount?: string | null
    toBankCode?: string | null
    toAccountName?: string | null
    amount: Decimal | DecimalJsLike | number | string
    description?: string | null
    referenceNumber?: string | null
    otpRequired?: boolean
    otpCode?: string | null
    transactionId?: string | null
    receiptUrl?: string | null
    errorMessage?: string | null
    submittedAt?: Date | string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SessionStepUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepUncheckedUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionStepUncheckedUpdateManyWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    stepName?: StringFieldUpdateOperationsInput | string
    stepOrder?: IntFieldUpdateOperationsInput | number
    status?: EnumStepStatusFieldUpdateOperationsInput | $Enums.StepStatus
    inputData?: NullableJsonNullValueInput | InputJsonValue
    outputData?: NullableJsonNullValueInput | InputJsonValue
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedTransactionUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedTransactionUncheckedUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedTransactionUncheckedUpdateManyWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    transactionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    postingDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    description?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    type?: StringFieldUpdateOperationsInput | string
    balance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    rawData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedBalanceUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedBalanceUncheckedUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScrapedBalanceUncheckedUpdateManyWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    availableBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    currency?: StringFieldUpdateOperationsInput | string
    scrapedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankMutationUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankMutationUncheckedUpdateWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BankMutationUncheckedUpdateManyWithoutScrapingSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumMutationTypeFieldUpdateOperationsInput | $Enums.MutationType
    status?: EnumMutationStatusFieldUpdateOperationsInput | $Enums.MutationStatus
    fromAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toAccount?: NullableStringFieldUpdateOperationsInput | string | null
    toBankCode?: NullableStringFieldUpdateOperationsInput | string | null
    toAccountName?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    otpRequired?: BoolFieldUpdateOperationsInput | boolean
    otpCode?: NullableStringFieldUpdateOperationsInput | string | null
    transactionId?: NullableStringFieldUpdateOperationsInput | string | null
    receiptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}