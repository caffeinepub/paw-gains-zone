var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { P as ProtocolError, T as TimeoutWaitingForResponseErrorCode, k as utf8ToBytes, E as ExternalError, M as MissingRootKeyErrorCode, l as Certificate, m as lookupResultToBuffer, n as RequestStatusResponseStatus, U as UnknownError, o as RequestStatusDoneNoReplyErrorCode, p as RejectError, q as CertifiedRejectErrorCode, s as UNREACHABLE_ERROR, I as InputError, t as InvalidReadStateRequestErrorCode, v as ReadRequestType, w as Principal, x as IDL, y as MissingCanisterIdErrorCode, z as HttpAgent, A as encode, Q as QueryResponseStatus, D as UncertifiedRejectErrorCode, F as isV3ResponseBody, G as isV2ResponseBody, J as UncertifiedRejectUpdateErrorCode, K as UnexpectedErrorCode, N as decode, O as Subscribable, V as pendingThenable, W as resolveEnabled, Y as shallowEqualObjects, Z as resolveStaleTime, _ as noop, $ as environmentManager, a0 as isValidTimeout, a1 as timeUntilStale, a2 as timeoutManager, a3 as focusManager, a4 as fetchState, a5 as replaceData, a6 as notifyManager, a7 as hashKey, a8 as getDefaultState, r as reactExports, a9 as shouldThrowError, g as useQueryClient, aa as useInternetIdentity, ab as createActorWithConfig, j as jsxRuntimeExports, a as cn, ac as Variant, ad as Record, ae as Opt, af as Tuple, ag as Vec, ah as Service, ai as Func, aj as Text, ak as Nat, al as Float64, am as Null, an as Int, ao as Principal$1, ap as Bool, d as React, aq as composeRefs, e as reactDomExports, R as React2, f as ReactDOM } from "./index-87u-OYOo.js";
import { P as Primitive$1 } from "./input-CZjH4FCy.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout2 = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout2));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      const isAuthenticated = !!identity;
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const ActivityType = Variant({
  "swimming": Null,
  "other": Null,
  "yoga": Null,
  "walking": Null,
  "cycling": Null,
  "running": Null
});
const DateStr = Text;
const ActivityEntryInput = Record({
  "durationMins": Opt(Nat),
  "activityType": ActivityType,
  "date": DateStr,
  "steps": Opt(Nat),
  "notes": Opt(Text)
});
const UserId = Principal$1;
const Timestamp = Int;
const ActivityEntry = Record({
  "id": Nat,
  "durationMins": Opt(Nat),
  "activityType": ActivityType,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "steps": Opt(Nat),
  "notes": Opt(Text)
});
const MealTime = Variant({
  "breakfast": Null,
  "lunch": Null,
  "snack": Null,
  "dinner": Null
});
const FoodEntryInput = Record({
  "date": DateStr,
  "fatG": Float64,
  "calories": Nat,
  "photoUrl": Opt(Text),
  "carbsG": Float64,
  "mealName": Text,
  "mealTime": MealTime,
  "proteinG": Float64
});
const FoodEntry = Record({
  "id": Nat,
  "userId": UserId,
  "date": DateStr,
  "fatG": Float64,
  "calories": Nat,
  "createdAt": Timestamp,
  "photoUrl": Opt(Text),
  "carbsG": Float64,
  "mealName": Text,
  "mealTime": MealTime,
  "proteinG": Float64
});
const MachineWeightEntryInput = Record({
  "date": DateStr,
  "reps": Nat,
  "sets": Nat,
  "weightKg": Float64,
  "notes": Text,
  "machineName": Text
});
const PeriodMood = Variant({
  "Sad": Null,
  "Irritable": Null,
  "Calm": Null,
  "Tired": Null,
  "Happy": Null,
  "Anxious": Null
});
const PeriodIntensity = Variant({
  "heavy": Null,
  "light": Null,
  "medium": Null
});
const PeriodEntryInput = Record({
  "durationDays": Nat,
  "mood": Opt(PeriodMood),
  "notes": Text,
  "crampsLevel": Opt(Nat),
  "intensity": PeriodIntensity,
  "startDate": DateStr,
  "flowNotes": Opt(Text)
});
const PhotoEntryInput = Record({
  "weightAtTime": Opt(Float64),
  "date": DateStr,
  "note": Opt(Text),
  "photoUrl": Text
});
const PhotoEntry = Record({
  "id": Nat,
  "weightAtTime": Opt(Float64),
  "userId": UserId,
  "date": DateStr,
  "note": Opt(Text),
  "createdAt": Timestamp,
  "photoUrl": Text
});
const SleepEntryInput = Record({
  "date": DateStr,
  "hoursSlept": Float64,
  "energyLevel": Opt(Nat)
});
const SleepEntry = Record({
  "id": Nat,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "hoursSlept": Float64,
  "energyLevel": Opt(Nat)
});
const WaterEntryInput = Record({
  "glasses": Nat,
  "date": DateStr
});
const WeightEntryInput = Record({
  "weight": Float64,
  "date": DateStr,
  "notes": Text
});
const WeightEntry = Record({
  "id": Nat,
  "weight": Float64,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "notes": Text
});
const WorkoutEntryInput = Record({
  "repsDone": Nat,
  "date": DateStr,
  "notes": Text,
  "exerciseName": Text,
  "workoutDay": Text,
  "setsDone": Nat
});
const WorkoutEntry = Record({
  "id": Nat,
  "repsDone": Nat,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "notes": Text,
  "exerciseName": Text,
  "workoutDay": Text,
  "setsDone": Nat
});
const FoodAnalysis = Record({
  "fatG": Float64,
  "calories": Nat,
  "carbsG": Float64,
  "confidence": Text,
  "proteinG": Float64,
  "foodName": Text
});
const AchievementId = Variant({
  "sleep8hrs": Null,
  "water50Glasses": Null,
  "streak30": Null,
  "streak60": Null,
  "firstPeriodLog": Null,
  "weeklyGoalMet": Null,
  "mealPlan1": Null,
  "steps10k": Null,
  "firstSleep": Null,
  "firstSteps": Null,
  "firstWorkout": Null,
  "streak7": Null,
  "photos5": Null,
  "firstMeal": Null,
  "firstPhoto": Null
});
const AchievementEntry = Record({
  "id": AchievementId,
  "dateStr": DateStr,
  "userId": UserId,
  "earnedAt": Timestamp
});
const MealSlot = Variant({
  "breakfast": Null,
  "lunch": Null,
  "snack": Null,
  "dinner": Null
});
const MealPlanSlot = Tuple(
  DateStr,
  MealSlot,
  Text,
  Nat,
  Nat,
  Nat,
  Nat
);
const MealPlanInput = Record({
  "weekStartDate": DateStr,
  "name": Text,
  "slots": Vec(MealPlanSlot)
});
const MealPlanEntry = Record({
  "id": Nat,
  "totalProteinG": Nat,
  "weekStartDate": DateStr,
  "userId": UserId,
  "name": Text,
  "createdAt": Timestamp,
  "totalFatG": Nat,
  "totalKcal": Nat,
  "slots": Vec(MealPlanSlot),
  "totalCarbsG": Nat
});
const WorkoutPlanExerciseInput = Record({
  "exerciseId": Text,
  "reps": Text,
  "sets": Nat,
  "durationMinutes": Opt(Nat),
  "notes": Opt(Text),
  "exerciseName": Text
});
const WorkoutPlanDayInput = Record({
  "weekday": Text,
  "exercises": Vec(WorkoutPlanExerciseInput)
});
const WorkoutPlanInput = Record({
  "days": Vec(WorkoutPlanDayInput),
  "name": Text,
  "description": Opt(Text)
});
const WorkoutPlanExercise = Record({
  "exerciseId": Text,
  "reps": Text,
  "sets": Nat,
  "durationMinutes": Opt(Nat),
  "notes": Opt(Text),
  "exerciseName": Text
});
const WorkoutPlanDay = Record({
  "weekday": Text,
  "exercises": Vec(WorkoutPlanExercise)
});
const WorkoutPlan = Record({
  "id": Text,
  "days": Vec(WorkoutPlanDay),
  "name": Text,
  "createdAt": Timestamp,
  "description": Opt(Text),
  "isActive": Bool,
  "updatedAt": Timestamp
});
const JournalEntry = Record({
  "id": Nat,
  "content": Text,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "updatedAt": Timestamp
});
const MachineWeightEntry = Record({
  "id": Nat,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "reps": Nat,
  "sets": Nat,
  "weightKg": Float64,
  "notes": Text,
  "machineName": Text
});
const NutritionChecklist = Record({
  "id": Nat,
  "waterMet": Bool,
  "userId": UserId,
  "date": DateStr,
  "createdAt": Timestamp,
  "fiberMet": Bool,
  "updatedAt": Timestamp,
  "calorieMet": Bool,
  "proteinMet": Bool
});
const PeriodEntry = Record({
  "id": Nat,
  "durationDays": Nat,
  "userId": UserId,
  "mood": Opt(PeriodMood),
  "createdAt": Timestamp,
  "updatedAt": Timestamp,
  "notes": Text,
  "crampsLevel": Opt(Nat),
  "intensity": PeriodIntensity,
  "startDate": DateStr,
  "flowNotes": Opt(Text)
});
const WeightUnit = Variant({ "kg": Null, "lbs": Null });
const Profile = Record({
  "proteinTarget": Opt(Nat),
  "calorieTarget": Nat,
  "userId": UserId,
  "goalWeight": Float64,
  "name": Text,
  "createdAt": Timestamp,
  "fatGoal": Opt(Nat),
  "carbsGoal": Opt(Nat),
  "weightUnit": WeightUnit,
  "updatedAt": Timestamp,
  "waterGoal": Opt(Nat)
});
const WaterEntry = Record({
  "id": Nat,
  "glasses": Nat,
  "userId": UserId,
  "date": DateStr,
  "loggedAt": Timestamp
});
const ActivityEntryUpdate = Record({
  "durationMins": Opt(Nat),
  "activityType": Opt(ActivityType),
  "steps": Opt(Nat),
  "notes": Opt(Text)
});
const FoodEntryUpdate = Record({
  "fatG": Float64,
  "calories": Nat,
  "photoUrl": Opt(Text),
  "carbsG": Float64,
  "mealName": Text,
  "mealTime": MealTime,
  "proteinG": Float64
});
const UpdateMachineWeightEntryInput = Record({
  "date": Opt(DateStr),
  "reps": Opt(Nat),
  "sets": Opt(Nat),
  "weightKg": Opt(Float64),
  "notes": Opt(Text),
  "machineName": Opt(Text)
});
const MealPlanUpdate = Record({
  "name": Opt(Text),
  "slots": Opt(Vec(MealPlanSlot))
});
const UpdatePeriodEntryInput = Record({
  "durationDays": Opt(Nat),
  "mood": Opt(PeriodMood),
  "notes": Opt(Text),
  "crampsLevel": Opt(Nat),
  "intensity": Opt(PeriodIntensity),
  "startDate": Opt(DateStr),
  "flowNotes": Opt(Text)
});
const UpdatePhotoEntryInput = Record({
  "weightAtTime": Opt(Float64),
  "note": Opt(Text)
});
const SleepEntryUpdate = Record({
  "hoursSlept": Opt(Float64),
  "energyLevel": Opt(Nat)
});
const WeightEntryUpdate = Record({
  "weight": Float64,
  "notes": Text
});
const WorkoutEntryUpdate = Record({
  "repsDone": Nat,
  "notes": Text,
  "exerciseName": Text,
  "workoutDay": Text,
  "setsDone": Nat
});
const WorkoutPlanUpdate = Record({
  "days": Opt(Vec(WorkoutPlanDayInput)),
  "name": Opt(Text),
  "description": Opt(Text)
});
const JournalEntryInput = Record({
  "content": Text,
  "date": DateStr
});
const NutritionChecklistInput = Record({
  "waterMet": Bool,
  "date": DateStr,
  "fiberMet": Bool,
  "calorieMet": Bool,
  "proteinMet": Bool
});
const ProfileInput = Record({
  "proteinTarget": Opt(Nat),
  "calorieTarget": Nat,
  "goalWeight": Float64,
  "name": Text,
  "fatGoal": Opt(Nat),
  "carbsGoal": Opt(Nat),
  "weightUnit": WeightUnit,
  "waterGoal": Opt(Nat)
});
Service({
  "addActivityEntry": Func([ActivityEntryInput], [ActivityEntry], []),
  "addFoodEntry": Func([FoodEntryInput], [FoodEntry], []),
  "addMachineWeightEntry": Func([MachineWeightEntryInput], [Nat], []),
  "addPeriodEntry": Func([PeriodEntryInput], [Nat], []),
  "addPhotoEntry": Func([PhotoEntryInput], [PhotoEntry], []),
  "addSleepEntry": Func([SleepEntryInput], [SleepEntry], []),
  "addWaterEntry": Func([WaterEntryInput], [Nat], []),
  "addWeightEntry": Func([WeightEntryInput], [WeightEntry], []),
  "addWorkoutEntry": Func([WorkoutEntryInput], [WorkoutEntry], []),
  "analyzeFoodPhoto": Func([Text, Text], [FoodAnalysis], []),
  "awardAchievement": Func(
    [AchievementId, DateStr],
    [Opt(AchievementEntry)],
    []
  ),
  "createMealPlan": Func([MealPlanInput], [MealPlanEntry], []),
  "createWorkoutPlan": Func([WorkoutPlanInput], [WorkoutPlan], []),
  "deleteActivityEntry": Func([Nat], [Bool], []),
  "deleteFoodEntry": Func([Nat], [Bool], []),
  "deleteJournalEntry": Func([DateStr], [Bool], []),
  "deleteMachineWeightEntry": Func([Nat], [Bool], []),
  "deleteMealPlan": Func([Nat], [Bool], []),
  "deleteNutritionChecklist": Func([DateStr], [Bool], []),
  "deletePeriodEntry": Func([Nat], [Bool], []),
  "deletePhotoEntry": Func([Nat], [Bool], []),
  "deleteProfile": Func([], [], []),
  "deleteSleepEntry": Func([Nat], [Bool], []),
  "deleteWaterEntry": Func([Nat], [Bool], []),
  "deleteWeightEntry": Func([Nat], [Bool], []),
  "deleteWorkoutEntry": Func([Nat], [Bool], []),
  "deleteWorkoutPlan": Func([Text], [Bool], []),
  "getAchievement": Func(
    [AchievementId],
    [Opt(AchievementEntry)],
    ["query"]
  ),
  "getActiveWorkoutPlan": Func([], [Opt(WorkoutPlan)], ["query"]),
  "getActivityEntriesByDate": Func(
    [DateStr],
    [Vec(ActivityEntry)],
    ["query"]
  ),
  "getActivityEntry": Func([Nat], [Opt(ActivityEntry)], ["query"]),
  "getFoodEntriesByDate": Func([DateStr], [Vec(FoodEntry)], ["query"]),
  "getFoodEntry": Func([Nat], [Opt(FoodEntry)], ["query"]),
  "getJournalEntryByDate": Func(
    [DateStr],
    [Opt(JournalEntry)],
    ["query"]
  ),
  "getLast30DaysSleep": Func([], [Vec(SleepEntry)], ["query"]),
  "getMachineWeightEntriesByMachine": Func(
    [Text],
    [Vec(MachineWeightEntry)],
    ["query"]
  ),
  "getMachineWeightEntry": Func(
    [Nat],
    [Opt(MachineWeightEntry)],
    ["query"]
  ),
  "getMealPlan": Func([Nat], [Opt(MealPlanEntry)], ["query"]),
  "getNutritionChecklist": Func(
    [DateStr],
    [Opt(NutritionChecklist)],
    ["query"]
  ),
  "getPeriodEntry": Func([Nat], [Opt(PeriodEntry)], ["query"]),
  "getPhotoEntry": Func([Nat], [Opt(PhotoEntry)], ["query"]),
  "getProfile": Func([], [Opt(Profile)], ["query"]),
  "getSleepEntry": Func([Nat], [Opt(SleepEntry)], ["query"]),
  "getSleepEntryByDate": Func([DateStr], [Opt(SleepEntry)], ["query"]),
  "getStreak": Func([DateStr], [Nat], ["query"]),
  "getTotalSteps": Func([DateStr, DateStr], [Nat], ["query"]),
  "getWaterEntryByDate": Func([DateStr], [Opt(WaterEntry)], ["query"]),
  "getWeightEntry": Func([Nat], [Opt(WeightEntry)], ["query"]),
  "getWeightLast30Days": Func([], [Vec(WeightEntry)], ["query"]),
  "getWorkoutEntriesByDate": Func(
    [DateStr],
    [Vec(WorkoutEntry)],
    ["query"]
  ),
  "getWorkoutEntry": Func([Nat], [Opt(WorkoutEntry)], ["query"]),
  "getWorkoutPlan": Func([Text], [Opt(WorkoutPlan)], ["query"]),
  "hasAchievement": Func([AchievementId], [Bool], ["query"]),
  "listAchievements": Func([], [Vec(AchievementEntry)], ["query"]),
  "listActivityEntries": Func([], [Vec(ActivityEntry)], ["query"]),
  "listFoodEntries": Func([], [Vec(FoodEntry)], ["query"]),
  "listJournalEntries": Func([], [Vec(JournalEntry)], ["query"]),
  "listMachineWeightEntries": Func(
    [],
    [Vec(MachineWeightEntry)],
    ["query"]
  ),
  "listMealPlans": Func([], [Vec(MealPlanEntry)], ["query"]),
  "listNutritionChecklists": Func(
    [],
    [Vec(NutritionChecklist)],
    ["query"]
  ),
  "listPeriodEntries": Func([], [Vec(PeriodEntry)], ["query"]),
  "listPhotoEntries": Func([], [Vec(PhotoEntry)], ["query"]),
  "listSleepEntries": Func([], [Vec(SleepEntry)], ["query"]),
  "listWaterEntries": Func([], [Vec(WaterEntry)], ["query"]),
  "listWeightEntries": Func([], [Vec(WeightEntry)], ["query"]),
  "listWorkoutEntries": Func([], [Vec(WorkoutEntry)], ["query"]),
  "listWorkoutPlans": Func([], [Vec(WorkoutPlan)], ["query"]),
  "setActiveWorkoutPlan": Func([Text], [Bool], []),
  "setClaudeApiKey": Func([Text], [], []),
  "updateActivityEntry": Func(
    [Nat, ActivityEntryUpdate],
    [Opt(ActivityEntry)],
    []
  ),
  "updateFoodEntry": Func(
    [Nat, FoodEntryUpdate],
    [Opt(FoodEntry)],
    []
  ),
  "updateMachineWeightEntry": Func(
    [Nat, UpdateMachineWeightEntryInput],
    [Bool],
    []
  ),
  "updateMealPlan": Func(
    [Nat, MealPlanUpdate],
    [Opt(MealPlanEntry)],
    []
  ),
  "updatePeriodEntry": Func(
    [Nat, UpdatePeriodEntryInput],
    [Bool],
    []
  ),
  "updatePhotoEntry": Func(
    [Nat, UpdatePhotoEntryInput],
    [Opt(PhotoEntry)],
    []
  ),
  "updateSleepEntry": Func(
    [Nat, SleepEntryUpdate],
    [Opt(SleepEntry)],
    []
  ),
  "updateWaterEntry": Func([Nat, Nat], [Bool], []),
  "updateWeightEntry": Func(
    [Nat, WeightEntryUpdate],
    [Opt(WeightEntry)],
    []
  ),
  "updateWorkoutEntry": Func(
    [Nat, WorkoutEntryUpdate],
    [Opt(WorkoutEntry)],
    []
  ),
  "updateWorkoutPlan": Func(
    [Text, WorkoutPlanUpdate],
    [Opt(WorkoutPlan)],
    []
  ),
  "upsertJournalEntry": Func([JournalEntryInput], [Nat], []),
  "upsertNutritionChecklist": Func(
    [NutritionChecklistInput],
    [NutritionChecklist],
    []
  ),
  "upsertProfile": Func([ProfileInput], [Profile], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const ActivityType2 = IDL2.Variant({
    "swimming": IDL2.Null,
    "other": IDL2.Null,
    "yoga": IDL2.Null,
    "walking": IDL2.Null,
    "cycling": IDL2.Null,
    "running": IDL2.Null
  });
  const DateStr2 = IDL2.Text;
  const ActivityEntryInput2 = IDL2.Record({
    "durationMins": IDL2.Opt(IDL2.Nat),
    "activityType": ActivityType2,
    "date": DateStr2,
    "steps": IDL2.Opt(IDL2.Nat),
    "notes": IDL2.Opt(IDL2.Text)
  });
  const UserId2 = IDL2.Principal;
  const Timestamp2 = IDL2.Int;
  const ActivityEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "durationMins": IDL2.Opt(IDL2.Nat),
    "activityType": ActivityType2,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "steps": IDL2.Opt(IDL2.Nat),
    "notes": IDL2.Opt(IDL2.Text)
  });
  const MealTime2 = IDL2.Variant({
    "breakfast": IDL2.Null,
    "lunch": IDL2.Null,
    "snack": IDL2.Null,
    "dinner": IDL2.Null
  });
  const FoodEntryInput2 = IDL2.Record({
    "date": DateStr2,
    "fatG": IDL2.Float64,
    "calories": IDL2.Nat,
    "photoUrl": IDL2.Opt(IDL2.Text),
    "carbsG": IDL2.Float64,
    "mealName": IDL2.Text,
    "mealTime": MealTime2,
    "proteinG": IDL2.Float64
  });
  const FoodEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "userId": UserId2,
    "date": DateStr2,
    "fatG": IDL2.Float64,
    "calories": IDL2.Nat,
    "createdAt": Timestamp2,
    "photoUrl": IDL2.Opt(IDL2.Text),
    "carbsG": IDL2.Float64,
    "mealName": IDL2.Text,
    "mealTime": MealTime2,
    "proteinG": IDL2.Float64
  });
  const MachineWeightEntryInput2 = IDL2.Record({
    "date": DateStr2,
    "reps": IDL2.Nat,
    "sets": IDL2.Nat,
    "weightKg": IDL2.Float64,
    "notes": IDL2.Text,
    "machineName": IDL2.Text
  });
  const PeriodMood2 = IDL2.Variant({
    "Sad": IDL2.Null,
    "Irritable": IDL2.Null,
    "Calm": IDL2.Null,
    "Tired": IDL2.Null,
    "Happy": IDL2.Null,
    "Anxious": IDL2.Null
  });
  const PeriodIntensity2 = IDL2.Variant({
    "heavy": IDL2.Null,
    "light": IDL2.Null,
    "medium": IDL2.Null
  });
  const PeriodEntryInput2 = IDL2.Record({
    "durationDays": IDL2.Nat,
    "mood": IDL2.Opt(PeriodMood2),
    "notes": IDL2.Text,
    "crampsLevel": IDL2.Opt(IDL2.Nat),
    "intensity": PeriodIntensity2,
    "startDate": DateStr2,
    "flowNotes": IDL2.Opt(IDL2.Text)
  });
  const PhotoEntryInput2 = IDL2.Record({
    "weightAtTime": IDL2.Opt(IDL2.Float64),
    "date": DateStr2,
    "note": IDL2.Opt(IDL2.Text),
    "photoUrl": IDL2.Text
  });
  const PhotoEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "weightAtTime": IDL2.Opt(IDL2.Float64),
    "userId": UserId2,
    "date": DateStr2,
    "note": IDL2.Opt(IDL2.Text),
    "createdAt": Timestamp2,
    "photoUrl": IDL2.Text
  });
  const SleepEntryInput2 = IDL2.Record({
    "date": DateStr2,
    "hoursSlept": IDL2.Float64,
    "energyLevel": IDL2.Opt(IDL2.Nat)
  });
  const SleepEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "hoursSlept": IDL2.Float64,
    "energyLevel": IDL2.Opt(IDL2.Nat)
  });
  const WaterEntryInput2 = IDL2.Record({ "glasses": IDL2.Nat, "date": DateStr2 });
  const WeightEntryInput2 = IDL2.Record({
    "weight": IDL2.Float64,
    "date": DateStr2,
    "notes": IDL2.Text
  });
  const WeightEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "weight": IDL2.Float64,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "notes": IDL2.Text
  });
  const WorkoutEntryInput2 = IDL2.Record({
    "repsDone": IDL2.Nat,
    "date": DateStr2,
    "notes": IDL2.Text,
    "exerciseName": IDL2.Text,
    "workoutDay": IDL2.Text,
    "setsDone": IDL2.Nat
  });
  const WorkoutEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "repsDone": IDL2.Nat,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "notes": IDL2.Text,
    "exerciseName": IDL2.Text,
    "workoutDay": IDL2.Text,
    "setsDone": IDL2.Nat
  });
  const FoodAnalysis2 = IDL2.Record({
    "fatG": IDL2.Float64,
    "calories": IDL2.Nat,
    "carbsG": IDL2.Float64,
    "confidence": IDL2.Text,
    "proteinG": IDL2.Float64,
    "foodName": IDL2.Text
  });
  const AchievementId2 = IDL2.Variant({
    "sleep8hrs": IDL2.Null,
    "water50Glasses": IDL2.Null,
    "streak30": IDL2.Null,
    "streak60": IDL2.Null,
    "firstPeriodLog": IDL2.Null,
    "weeklyGoalMet": IDL2.Null,
    "mealPlan1": IDL2.Null,
    "steps10k": IDL2.Null,
    "firstSleep": IDL2.Null,
    "firstSteps": IDL2.Null,
    "firstWorkout": IDL2.Null,
    "streak7": IDL2.Null,
    "photos5": IDL2.Null,
    "firstMeal": IDL2.Null,
    "firstPhoto": IDL2.Null
  });
  const AchievementEntry2 = IDL2.Record({
    "id": AchievementId2,
    "dateStr": DateStr2,
    "userId": UserId2,
    "earnedAt": Timestamp2
  });
  const MealSlot2 = IDL2.Variant({
    "breakfast": IDL2.Null,
    "lunch": IDL2.Null,
    "snack": IDL2.Null,
    "dinner": IDL2.Null
  });
  const MealPlanSlot2 = IDL2.Tuple(
    DateStr2,
    MealSlot2,
    IDL2.Text,
    IDL2.Nat,
    IDL2.Nat,
    IDL2.Nat,
    IDL2.Nat
  );
  const MealPlanInput2 = IDL2.Record({
    "weekStartDate": DateStr2,
    "name": IDL2.Text,
    "slots": IDL2.Vec(MealPlanSlot2)
  });
  const MealPlanEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "totalProteinG": IDL2.Nat,
    "weekStartDate": DateStr2,
    "userId": UserId2,
    "name": IDL2.Text,
    "createdAt": Timestamp2,
    "totalFatG": IDL2.Nat,
    "totalKcal": IDL2.Nat,
    "slots": IDL2.Vec(MealPlanSlot2),
    "totalCarbsG": IDL2.Nat
  });
  const WorkoutPlanExerciseInput2 = IDL2.Record({
    "exerciseId": IDL2.Text,
    "reps": IDL2.Text,
    "sets": IDL2.Nat,
    "durationMinutes": IDL2.Opt(IDL2.Nat),
    "notes": IDL2.Opt(IDL2.Text),
    "exerciseName": IDL2.Text
  });
  const WorkoutPlanDayInput2 = IDL2.Record({
    "weekday": IDL2.Text,
    "exercises": IDL2.Vec(WorkoutPlanExerciseInput2)
  });
  const WorkoutPlanInput2 = IDL2.Record({
    "days": IDL2.Vec(WorkoutPlanDayInput2),
    "name": IDL2.Text,
    "description": IDL2.Opt(IDL2.Text)
  });
  const WorkoutPlanExercise2 = IDL2.Record({
    "exerciseId": IDL2.Text,
    "reps": IDL2.Text,
    "sets": IDL2.Nat,
    "durationMinutes": IDL2.Opt(IDL2.Nat),
    "notes": IDL2.Opt(IDL2.Text),
    "exerciseName": IDL2.Text
  });
  const WorkoutPlanDay2 = IDL2.Record({
    "weekday": IDL2.Text,
    "exercises": IDL2.Vec(WorkoutPlanExercise2)
  });
  const WorkoutPlan2 = IDL2.Record({
    "id": IDL2.Text,
    "days": IDL2.Vec(WorkoutPlanDay2),
    "name": IDL2.Text,
    "createdAt": Timestamp2,
    "description": IDL2.Opt(IDL2.Text),
    "isActive": IDL2.Bool,
    "updatedAt": Timestamp2
  });
  const JournalEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "content": IDL2.Text,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "updatedAt": Timestamp2
  });
  const MachineWeightEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "reps": IDL2.Nat,
    "sets": IDL2.Nat,
    "weightKg": IDL2.Float64,
    "notes": IDL2.Text,
    "machineName": IDL2.Text
  });
  const NutritionChecklist2 = IDL2.Record({
    "id": IDL2.Nat,
    "waterMet": IDL2.Bool,
    "userId": UserId2,
    "date": DateStr2,
    "createdAt": Timestamp2,
    "fiberMet": IDL2.Bool,
    "updatedAt": Timestamp2,
    "calorieMet": IDL2.Bool,
    "proteinMet": IDL2.Bool
  });
  const PeriodEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "durationDays": IDL2.Nat,
    "userId": UserId2,
    "mood": IDL2.Opt(PeriodMood2),
    "createdAt": Timestamp2,
    "updatedAt": Timestamp2,
    "notes": IDL2.Text,
    "crampsLevel": IDL2.Opt(IDL2.Nat),
    "intensity": PeriodIntensity2,
    "startDate": DateStr2,
    "flowNotes": IDL2.Opt(IDL2.Text)
  });
  const WeightUnit2 = IDL2.Variant({ "kg": IDL2.Null, "lbs": IDL2.Null });
  const Profile2 = IDL2.Record({
    "proteinTarget": IDL2.Opt(IDL2.Nat),
    "calorieTarget": IDL2.Nat,
    "userId": UserId2,
    "goalWeight": IDL2.Float64,
    "name": IDL2.Text,
    "createdAt": Timestamp2,
    "fatGoal": IDL2.Opt(IDL2.Nat),
    "carbsGoal": IDL2.Opt(IDL2.Nat),
    "weightUnit": WeightUnit2,
    "updatedAt": Timestamp2,
    "waterGoal": IDL2.Opt(IDL2.Nat)
  });
  const WaterEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "glasses": IDL2.Nat,
    "userId": UserId2,
    "date": DateStr2,
    "loggedAt": Timestamp2
  });
  const ActivityEntryUpdate2 = IDL2.Record({
    "durationMins": IDL2.Opt(IDL2.Nat),
    "activityType": IDL2.Opt(ActivityType2),
    "steps": IDL2.Opt(IDL2.Nat),
    "notes": IDL2.Opt(IDL2.Text)
  });
  const FoodEntryUpdate2 = IDL2.Record({
    "fatG": IDL2.Float64,
    "calories": IDL2.Nat,
    "photoUrl": IDL2.Opt(IDL2.Text),
    "carbsG": IDL2.Float64,
    "mealName": IDL2.Text,
    "mealTime": MealTime2,
    "proteinG": IDL2.Float64
  });
  const UpdateMachineWeightEntryInput2 = IDL2.Record({
    "date": IDL2.Opt(DateStr2),
    "reps": IDL2.Opt(IDL2.Nat),
    "sets": IDL2.Opt(IDL2.Nat),
    "weightKg": IDL2.Opt(IDL2.Float64),
    "notes": IDL2.Opt(IDL2.Text),
    "machineName": IDL2.Opt(IDL2.Text)
  });
  const MealPlanUpdate2 = IDL2.Record({
    "name": IDL2.Opt(IDL2.Text),
    "slots": IDL2.Opt(IDL2.Vec(MealPlanSlot2))
  });
  const UpdatePeriodEntryInput2 = IDL2.Record({
    "durationDays": IDL2.Opt(IDL2.Nat),
    "mood": IDL2.Opt(PeriodMood2),
    "notes": IDL2.Opt(IDL2.Text),
    "crampsLevel": IDL2.Opt(IDL2.Nat),
    "intensity": IDL2.Opt(PeriodIntensity2),
    "startDate": IDL2.Opt(DateStr2),
    "flowNotes": IDL2.Opt(IDL2.Text)
  });
  const UpdatePhotoEntryInput2 = IDL2.Record({
    "weightAtTime": IDL2.Opt(IDL2.Float64),
    "note": IDL2.Opt(IDL2.Text)
  });
  const SleepEntryUpdate2 = IDL2.Record({
    "hoursSlept": IDL2.Opt(IDL2.Float64),
    "energyLevel": IDL2.Opt(IDL2.Nat)
  });
  const WeightEntryUpdate2 = IDL2.Record({
    "weight": IDL2.Float64,
    "notes": IDL2.Text
  });
  const WorkoutEntryUpdate2 = IDL2.Record({
    "repsDone": IDL2.Nat,
    "notes": IDL2.Text,
    "exerciseName": IDL2.Text,
    "workoutDay": IDL2.Text,
    "setsDone": IDL2.Nat
  });
  const WorkoutPlanUpdate2 = IDL2.Record({
    "days": IDL2.Opt(IDL2.Vec(WorkoutPlanDayInput2)),
    "name": IDL2.Opt(IDL2.Text),
    "description": IDL2.Opt(IDL2.Text)
  });
  const JournalEntryInput2 = IDL2.Record({
    "content": IDL2.Text,
    "date": DateStr2
  });
  const NutritionChecklistInput2 = IDL2.Record({
    "waterMet": IDL2.Bool,
    "date": DateStr2,
    "fiberMet": IDL2.Bool,
    "calorieMet": IDL2.Bool,
    "proteinMet": IDL2.Bool
  });
  const ProfileInput2 = IDL2.Record({
    "proteinTarget": IDL2.Opt(IDL2.Nat),
    "calorieTarget": IDL2.Nat,
    "goalWeight": IDL2.Float64,
    "name": IDL2.Text,
    "fatGoal": IDL2.Opt(IDL2.Nat),
    "carbsGoal": IDL2.Opt(IDL2.Nat),
    "weightUnit": WeightUnit2,
    "waterGoal": IDL2.Opt(IDL2.Nat)
  });
  return IDL2.Service({
    "addActivityEntry": IDL2.Func([ActivityEntryInput2], [ActivityEntry2], []),
    "addFoodEntry": IDL2.Func([FoodEntryInput2], [FoodEntry2], []),
    "addMachineWeightEntry": IDL2.Func(
      [MachineWeightEntryInput2],
      [IDL2.Nat],
      []
    ),
    "addPeriodEntry": IDL2.Func([PeriodEntryInput2], [IDL2.Nat], []),
    "addPhotoEntry": IDL2.Func([PhotoEntryInput2], [PhotoEntry2], []),
    "addSleepEntry": IDL2.Func([SleepEntryInput2], [SleepEntry2], []),
    "addWaterEntry": IDL2.Func([WaterEntryInput2], [IDL2.Nat], []),
    "addWeightEntry": IDL2.Func([WeightEntryInput2], [WeightEntry2], []),
    "addWorkoutEntry": IDL2.Func([WorkoutEntryInput2], [WorkoutEntry2], []),
    "analyzeFoodPhoto": IDL2.Func([IDL2.Text, IDL2.Text], [FoodAnalysis2], []),
    "awardAchievement": IDL2.Func(
      [AchievementId2, DateStr2],
      [IDL2.Opt(AchievementEntry2)],
      []
    ),
    "createMealPlan": IDL2.Func([MealPlanInput2], [MealPlanEntry2], []),
    "createWorkoutPlan": IDL2.Func([WorkoutPlanInput2], [WorkoutPlan2], []),
    "deleteActivityEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteFoodEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteJournalEntry": IDL2.Func([DateStr2], [IDL2.Bool], []),
    "deleteMachineWeightEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMealPlan": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteNutritionChecklist": IDL2.Func([DateStr2], [IDL2.Bool], []),
    "deletePeriodEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deletePhotoEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteProfile": IDL2.Func([], [], []),
    "deleteSleepEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteWaterEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteWeightEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteWorkoutEntry": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteWorkoutPlan": IDL2.Func([IDL2.Text], [IDL2.Bool], []),
    "getAchievement": IDL2.Func(
      [AchievementId2],
      [IDL2.Opt(AchievementEntry2)],
      ["query"]
    ),
    "getActiveWorkoutPlan": IDL2.Func([], [IDL2.Opt(WorkoutPlan2)], ["query"]),
    "getActivityEntriesByDate": IDL2.Func(
      [DateStr2],
      [IDL2.Vec(ActivityEntry2)],
      ["query"]
    ),
    "getActivityEntry": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Opt(ActivityEntry2)],
      ["query"]
    ),
    "getFoodEntriesByDate": IDL2.Func(
      [DateStr2],
      [IDL2.Vec(FoodEntry2)],
      ["query"]
    ),
    "getFoodEntry": IDL2.Func([IDL2.Nat], [IDL2.Opt(FoodEntry2)], ["query"]),
    "getJournalEntryByDate": IDL2.Func(
      [DateStr2],
      [IDL2.Opt(JournalEntry2)],
      ["query"]
    ),
    "getLast30DaysSleep": IDL2.Func([], [IDL2.Vec(SleepEntry2)], ["query"]),
    "getMachineWeightEntriesByMachine": IDL2.Func(
      [IDL2.Text],
      [IDL2.Vec(MachineWeightEntry2)],
      ["query"]
    ),
    "getMachineWeightEntry": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Opt(MachineWeightEntry2)],
      ["query"]
    ),
    "getMealPlan": IDL2.Func([IDL2.Nat], [IDL2.Opt(MealPlanEntry2)], ["query"]),
    "getNutritionChecklist": IDL2.Func(
      [DateStr2],
      [IDL2.Opt(NutritionChecklist2)],
      ["query"]
    ),
    "getPeriodEntry": IDL2.Func([IDL2.Nat], [IDL2.Opt(PeriodEntry2)], ["query"]),
    "getPhotoEntry": IDL2.Func([IDL2.Nat], [IDL2.Opt(PhotoEntry2)], ["query"]),
    "getProfile": IDL2.Func([], [IDL2.Opt(Profile2)], ["query"]),
    "getSleepEntry": IDL2.Func([IDL2.Nat], [IDL2.Opt(SleepEntry2)], ["query"]),
    "getSleepEntryByDate": IDL2.Func(
      [DateStr2],
      [IDL2.Opt(SleepEntry2)],
      ["query"]
    ),
    "getStreak": IDL2.Func([DateStr2], [IDL2.Nat], ["query"]),
    "getTotalSteps": IDL2.Func([DateStr2, DateStr2], [IDL2.Nat], ["query"]),
    "getWaterEntryByDate": IDL2.Func(
      [DateStr2],
      [IDL2.Opt(WaterEntry2)],
      ["query"]
    ),
    "getWeightEntry": IDL2.Func([IDL2.Nat], [IDL2.Opt(WeightEntry2)], ["query"]),
    "getWeightLast30Days": IDL2.Func([], [IDL2.Vec(WeightEntry2)], ["query"]),
    "getWorkoutEntriesByDate": IDL2.Func(
      [DateStr2],
      [IDL2.Vec(WorkoutEntry2)],
      ["query"]
    ),
    "getWorkoutEntry": IDL2.Func([IDL2.Nat], [IDL2.Opt(WorkoutEntry2)], ["query"]),
    "getWorkoutPlan": IDL2.Func([IDL2.Text], [IDL2.Opt(WorkoutPlan2)], ["query"]),
    "hasAchievement": IDL2.Func([AchievementId2], [IDL2.Bool], ["query"]),
    "listAchievements": IDL2.Func([], [IDL2.Vec(AchievementEntry2)], ["query"]),
    "listActivityEntries": IDL2.Func([], [IDL2.Vec(ActivityEntry2)], ["query"]),
    "listFoodEntries": IDL2.Func([], [IDL2.Vec(FoodEntry2)], ["query"]),
    "listJournalEntries": IDL2.Func([], [IDL2.Vec(JournalEntry2)], ["query"]),
    "listMachineWeightEntries": IDL2.Func(
      [],
      [IDL2.Vec(MachineWeightEntry2)],
      ["query"]
    ),
    "listMealPlans": IDL2.Func([], [IDL2.Vec(MealPlanEntry2)], ["query"]),
    "listNutritionChecklists": IDL2.Func(
      [],
      [IDL2.Vec(NutritionChecklist2)],
      ["query"]
    ),
    "listPeriodEntries": IDL2.Func([], [IDL2.Vec(PeriodEntry2)], ["query"]),
    "listPhotoEntries": IDL2.Func([], [IDL2.Vec(PhotoEntry2)], ["query"]),
    "listSleepEntries": IDL2.Func([], [IDL2.Vec(SleepEntry2)], ["query"]),
    "listWaterEntries": IDL2.Func([], [IDL2.Vec(WaterEntry2)], ["query"]),
    "listWeightEntries": IDL2.Func([], [IDL2.Vec(WeightEntry2)], ["query"]),
    "listWorkoutEntries": IDL2.Func([], [IDL2.Vec(WorkoutEntry2)], ["query"]),
    "listWorkoutPlans": IDL2.Func([], [IDL2.Vec(WorkoutPlan2)], ["query"]),
    "setActiveWorkoutPlan": IDL2.Func([IDL2.Text], [IDL2.Bool], []),
    "setClaudeApiKey": IDL2.Func([IDL2.Text], [], []),
    "updateActivityEntry": IDL2.Func(
      [IDL2.Nat, ActivityEntryUpdate2],
      [IDL2.Opt(ActivityEntry2)],
      []
    ),
    "updateFoodEntry": IDL2.Func(
      [IDL2.Nat, FoodEntryUpdate2],
      [IDL2.Opt(FoodEntry2)],
      []
    ),
    "updateMachineWeightEntry": IDL2.Func(
      [IDL2.Nat, UpdateMachineWeightEntryInput2],
      [IDL2.Bool],
      []
    ),
    "updateMealPlan": IDL2.Func(
      [IDL2.Nat, MealPlanUpdate2],
      [IDL2.Opt(MealPlanEntry2)],
      []
    ),
    "updatePeriodEntry": IDL2.Func(
      [IDL2.Nat, UpdatePeriodEntryInput2],
      [IDL2.Bool],
      []
    ),
    "updatePhotoEntry": IDL2.Func(
      [IDL2.Nat, UpdatePhotoEntryInput2],
      [IDL2.Opt(PhotoEntry2)],
      []
    ),
    "updateSleepEntry": IDL2.Func(
      [IDL2.Nat, SleepEntryUpdate2],
      [IDL2.Opt(SleepEntry2)],
      []
    ),
    "updateWaterEntry": IDL2.Func([IDL2.Nat, IDL2.Nat], [IDL2.Bool], []),
    "updateWeightEntry": IDL2.Func(
      [IDL2.Nat, WeightEntryUpdate2],
      [IDL2.Opt(WeightEntry2)],
      []
    ),
    "updateWorkoutEntry": IDL2.Func(
      [IDL2.Nat, WorkoutEntryUpdate2],
      [IDL2.Opt(WorkoutEntry2)],
      []
    ),
    "updateWorkoutPlan": IDL2.Func(
      [IDL2.Text, WorkoutPlanUpdate2],
      [IDL2.Opt(WorkoutPlan2)],
      []
    ),
    "upsertJournalEntry": IDL2.Func([JournalEntryInput2], [IDL2.Nat], []),
    "upsertNutritionChecklist": IDL2.Func(
      [NutritionChecklistInput2],
      [NutritionChecklist2],
      []
    ),
    "upsertProfile": IDL2.Func([ProfileInput2], [Profile2], [])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
function record_opt_to_undefined(arg) {
  return arg == null ? void 0 : arg;
}
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async addActivityEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addActivityEntry(to_candid_ActivityEntryInput_n1(this._uploadFile, this._downloadFile, arg0));
        return from_candid_ActivityEntry_n5(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addActivityEntry(to_candid_ActivityEntryInput_n1(this._uploadFile, this._downloadFile, arg0));
      return from_candid_ActivityEntry_n5(this._uploadFile, this._downloadFile, result);
    }
  }
  async addFoodEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addFoodEntry(to_candid_FoodEntryInput_n11(this._uploadFile, this._downloadFile, arg0));
        return from_candid_FoodEntry_n15(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addFoodEntry(to_candid_FoodEntryInput_n11(this._uploadFile, this._downloadFile, arg0));
      return from_candid_FoodEntry_n15(this._uploadFile, this._downloadFile, result);
    }
  }
  async addMachineWeightEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addMachineWeightEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMachineWeightEntry(arg0);
      return result;
    }
  }
  async addPeriodEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addPeriodEntry(to_candid_PeriodEntryInput_n19(this._uploadFile, this._downloadFile, arg0));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addPeriodEntry(to_candid_PeriodEntryInput_n19(this._uploadFile, this._downloadFile, arg0));
      return result;
    }
  }
  async addPhotoEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addPhotoEntry(to_candid_PhotoEntryInput_n25(this._uploadFile, this._downloadFile, arg0));
        return from_candid_PhotoEntry_n27(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addPhotoEntry(to_candid_PhotoEntryInput_n25(this._uploadFile, this._downloadFile, arg0));
      return from_candid_PhotoEntry_n27(this._uploadFile, this._downloadFile, result);
    }
  }
  async addSleepEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addSleepEntry(to_candid_SleepEntryInput_n30(this._uploadFile, this._downloadFile, arg0));
        return from_candid_SleepEntry_n32(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSleepEntry(to_candid_SleepEntryInput_n30(this._uploadFile, this._downloadFile, arg0));
      return from_candid_SleepEntry_n32(this._uploadFile, this._downloadFile, result);
    }
  }
  async addWaterEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addWaterEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addWaterEntry(arg0);
      return result;
    }
  }
  async addWeightEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addWeightEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addWeightEntry(arg0);
      return result;
    }
  }
  async addWorkoutEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addWorkoutEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addWorkoutEntry(arg0);
      return result;
    }
  }
  async analyzeFoodPhoto(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.analyzeFoodPhoto(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.analyzeFoodPhoto(arg0, arg1);
      return result;
    }
  }
  async awardAchievement(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.awardAchievement(to_candid_AchievementId_n34(this._uploadFile, this._downloadFile, arg0), arg1);
        return from_candid_opt_n36(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.awardAchievement(to_candid_AchievementId_n34(this._uploadFile, this._downloadFile, arg0), arg1);
      return from_candid_opt_n36(this._uploadFile, this._downloadFile, result);
    }
  }
  async createMealPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.createMealPlan(to_candid_MealPlanInput_n41(this._uploadFile, this._downloadFile, arg0));
        return from_candid_MealPlanEntry_n47(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createMealPlan(to_candid_MealPlanInput_n41(this._uploadFile, this._downloadFile, arg0));
      return from_candid_MealPlanEntry_n47(this._uploadFile, this._downloadFile, result);
    }
  }
  async createWorkoutPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.createWorkoutPlan(to_candid_WorkoutPlanInput_n53(this._uploadFile, this._downloadFile, arg0));
        return from_candid_WorkoutPlan_n61(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createWorkoutPlan(to_candid_WorkoutPlanInput_n53(this._uploadFile, this._downloadFile, arg0));
      return from_candid_WorkoutPlan_n61(this._uploadFile, this._downloadFile, result);
    }
  }
  async deleteActivityEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteActivityEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteActivityEntry(arg0);
      return result;
    }
  }
  async deleteFoodEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteFoodEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteFoodEntry(arg0);
      return result;
    }
  }
  async deleteJournalEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteJournalEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteJournalEntry(arg0);
      return result;
    }
  }
  async deleteMachineWeightEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMachineWeightEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMachineWeightEntry(arg0);
      return result;
    }
  }
  async deleteMealPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMealPlan(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMealPlan(arg0);
      return result;
    }
  }
  async deleteNutritionChecklist(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteNutritionChecklist(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteNutritionChecklist(arg0);
      return result;
    }
  }
  async deletePeriodEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deletePeriodEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deletePeriodEntry(arg0);
      return result;
    }
  }
  async deletePhotoEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deletePhotoEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deletePhotoEntry(arg0);
      return result;
    }
  }
  async deleteProfile() {
    if (this.processError) {
      try {
        const result = await this.actor.deleteProfile();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteProfile();
      return result;
    }
  }
  async deleteSleepEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSleepEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSleepEntry(arg0);
      return result;
    }
  }
  async deleteWaterEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteWaterEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteWaterEntry(arg0);
      return result;
    }
  }
  async deleteWeightEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteWeightEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteWeightEntry(arg0);
      return result;
    }
  }
  async deleteWorkoutEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteWorkoutEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteWorkoutEntry(arg0);
      return result;
    }
  }
  async deleteWorkoutPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteWorkoutPlan(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteWorkoutPlan(arg0);
      return result;
    }
  }
  async getAchievement(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getAchievement(to_candid_AchievementId_n34(this._uploadFile, this._downloadFile, arg0));
        return from_candid_opt_n36(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAchievement(to_candid_AchievementId_n34(this._uploadFile, this._downloadFile, arg0));
      return from_candid_opt_n36(this._uploadFile, this._downloadFile, result);
    }
  }
  async getActiveWorkoutPlan() {
    if (this.processError) {
      try {
        const result = await this.actor.getActiveWorkoutPlan();
        return from_candid_opt_n69(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getActiveWorkoutPlan();
      return from_candid_opt_n69(this._uploadFile, this._downloadFile, result);
    }
  }
  async getActivityEntriesByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getActivityEntriesByDate(arg0);
        return from_candid_vec_n70(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getActivityEntriesByDate(arg0);
      return from_candid_vec_n70(this._uploadFile, this._downloadFile, result);
    }
  }
  async getActivityEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getActivityEntry(arg0);
        return from_candid_opt_n71(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getActivityEntry(arg0);
      return from_candid_opt_n71(this._uploadFile, this._downloadFile, result);
    }
  }
  async getFoodEntriesByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFoodEntriesByDate(arg0);
        return from_candid_vec_n72(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFoodEntriesByDate(arg0);
      return from_candid_vec_n72(this._uploadFile, this._downloadFile, result);
    }
  }
  async getFoodEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getFoodEntry(arg0);
        return from_candid_opt_n73(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getFoodEntry(arg0);
      return from_candid_opt_n73(this._uploadFile, this._downloadFile, result);
    }
  }
  async getJournalEntryByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getJournalEntryByDate(arg0);
        return from_candid_opt_n74(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getJournalEntryByDate(arg0);
      return from_candid_opt_n74(this._uploadFile, this._downloadFile, result);
    }
  }
  async getLast30DaysSleep() {
    if (this.processError) {
      try {
        const result = await this.actor.getLast30DaysSleep();
        return from_candid_vec_n75(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getLast30DaysSleep();
      return from_candid_vec_n75(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMachineWeightEntriesByMachine(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMachineWeightEntriesByMachine(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMachineWeightEntriesByMachine(arg0);
      return result;
    }
  }
  async getMachineWeightEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMachineWeightEntry(arg0);
        return from_candid_opt_n76(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMachineWeightEntry(arg0);
      return from_candid_opt_n76(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMealPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getMealPlan(arg0);
        return from_candid_opt_n77(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMealPlan(arg0);
      return from_candid_opt_n77(this._uploadFile, this._downloadFile, result);
    }
  }
  async getNutritionChecklist(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getNutritionChecklist(arg0);
        return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getNutritionChecklist(arg0);
      return from_candid_opt_n78(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPeriodEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPeriodEntry(arg0);
        return from_candid_opt_n79(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPeriodEntry(arg0);
      return from_candid_opt_n79(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPhotoEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPhotoEntry(arg0);
        return from_candid_opt_n87(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPhotoEntry(arg0);
      return from_candid_opt_n87(this._uploadFile, this._downloadFile, result);
    }
  }
  async getProfile() {
    if (this.processError) {
      try {
        const result = await this.actor.getProfile();
        return from_candid_opt_n88(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getProfile();
      return from_candid_opt_n88(this._uploadFile, this._downloadFile, result);
    }
  }
  async getSleepEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getSleepEntry(arg0);
        return from_candid_opt_n93(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSleepEntry(arg0);
      return from_candid_opt_n93(this._uploadFile, this._downloadFile, result);
    }
  }
  async getSleepEntryByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getSleepEntryByDate(arg0);
        return from_candid_opt_n93(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSleepEntryByDate(arg0);
      return from_candid_opt_n93(this._uploadFile, this._downloadFile, result);
    }
  }
  async getStreak(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getStreak(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getStreak(arg0);
      return result;
    }
  }
  async getTotalSteps(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.getTotalSteps(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getTotalSteps(arg0, arg1);
      return result;
    }
  }
  async getWaterEntryByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getWaterEntryByDate(arg0);
        return from_candid_opt_n94(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getWaterEntryByDate(arg0);
      return from_candid_opt_n94(this._uploadFile, this._downloadFile, result);
    }
  }
  async getWeightEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getWeightEntry(arg0);
        return from_candid_opt_n95(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getWeightEntry(arg0);
      return from_candid_opt_n95(this._uploadFile, this._downloadFile, result);
    }
  }
  async getWeightLast30Days() {
    if (this.processError) {
      try {
        const result = await this.actor.getWeightLast30Days();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getWeightLast30Days();
      return result;
    }
  }
  async getWorkoutEntriesByDate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getWorkoutEntriesByDate(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getWorkoutEntriesByDate(arg0);
      return result;
    }
  }
  async getWorkoutEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getWorkoutEntry(arg0);
        return from_candid_opt_n96(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getWorkoutEntry(arg0);
      return from_candid_opt_n96(this._uploadFile, this._downloadFile, result);
    }
  }
  async getWorkoutPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getWorkoutPlan(arg0);
        return from_candid_opt_n69(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getWorkoutPlan(arg0);
      return from_candid_opt_n69(this._uploadFile, this._downloadFile, result);
    }
  }
  async hasAchievement(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.hasAchievement(to_candid_AchievementId_n34(this._uploadFile, this._downloadFile, arg0));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.hasAchievement(to_candid_AchievementId_n34(this._uploadFile, this._downloadFile, arg0));
      return result;
    }
  }
  async listAchievements() {
    if (this.processError) {
      try {
        const result = await this.actor.listAchievements();
        return from_candid_vec_n97(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAchievements();
      return from_candid_vec_n97(this._uploadFile, this._downloadFile, result);
    }
  }
  async listActivityEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listActivityEntries();
        return from_candid_vec_n70(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listActivityEntries();
      return from_candid_vec_n70(this._uploadFile, this._downloadFile, result);
    }
  }
  async listFoodEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listFoodEntries();
        return from_candid_vec_n72(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listFoodEntries();
      return from_candid_vec_n72(this._uploadFile, this._downloadFile, result);
    }
  }
  async listJournalEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listJournalEntries();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listJournalEntries();
      return result;
    }
  }
  async listMachineWeightEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listMachineWeightEntries();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMachineWeightEntries();
      return result;
    }
  }
  async listMealPlans() {
    if (this.processError) {
      try {
        const result = await this.actor.listMealPlans();
        return from_candid_vec_n98(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMealPlans();
      return from_candid_vec_n98(this._uploadFile, this._downloadFile, result);
    }
  }
  async listNutritionChecklists() {
    if (this.processError) {
      try {
        const result = await this.actor.listNutritionChecklists();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listNutritionChecklists();
      return result;
    }
  }
  async listPeriodEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listPeriodEntries();
        return from_candid_vec_n99(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listPeriodEntries();
      return from_candid_vec_n99(this._uploadFile, this._downloadFile, result);
    }
  }
  async listPhotoEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listPhotoEntries();
        return from_candid_vec_n100(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listPhotoEntries();
      return from_candid_vec_n100(this._uploadFile, this._downloadFile, result);
    }
  }
  async listSleepEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listSleepEntries();
        return from_candid_vec_n75(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listSleepEntries();
      return from_candid_vec_n75(this._uploadFile, this._downloadFile, result);
    }
  }
  async listWaterEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listWaterEntries();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listWaterEntries();
      return result;
    }
  }
  async listWeightEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listWeightEntries();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listWeightEntries();
      return result;
    }
  }
  async listWorkoutEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listWorkoutEntries();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listWorkoutEntries();
      return result;
    }
  }
  async listWorkoutPlans() {
    if (this.processError) {
      try {
        const result = await this.actor.listWorkoutPlans();
        return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listWorkoutPlans();
      return from_candid_vec_n101(this._uploadFile, this._downloadFile, result);
    }
  }
  async setActiveWorkoutPlan(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.setActiveWorkoutPlan(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setActiveWorkoutPlan(arg0);
      return result;
    }
  }
  async setClaudeApiKey(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.setClaudeApiKey(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setClaudeApiKey(arg0);
      return result;
    }
  }
  async updateActivityEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateActivityEntry(arg0, to_candid_ActivityEntryUpdate_n102(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n71(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateActivityEntry(arg0, to_candid_ActivityEntryUpdate_n102(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n71(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateFoodEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFoodEntry(arg0, to_candid_FoodEntryUpdate_n104(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n73(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFoodEntry(arg0, to_candid_FoodEntryUpdate_n104(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n73(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateMachineWeightEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMachineWeightEntry(arg0, to_candid_UpdateMachineWeightEntryInput_n106(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMachineWeightEntry(arg0, to_candid_UpdateMachineWeightEntryInput_n106(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async updateMealPlan(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMealPlan(arg0, to_candid_MealPlanUpdate_n108(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n77(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMealPlan(arg0, to_candid_MealPlanUpdate_n108(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n77(this._uploadFile, this._downloadFile, result);
    }
  }
  async updatePeriodEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePeriodEntry(arg0, to_candid_UpdatePeriodEntryInput_n110(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePeriodEntry(arg0, to_candid_UpdatePeriodEntryInput_n110(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async updatePhotoEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePhotoEntry(arg0, to_candid_UpdatePhotoEntryInput_n112(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n87(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePhotoEntry(arg0, to_candid_UpdatePhotoEntryInput_n112(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n87(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateSleepEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSleepEntry(arg0, to_candid_SleepEntryUpdate_n114(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n93(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSleepEntry(arg0, to_candid_SleepEntryUpdate_n114(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n93(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateWaterEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateWaterEntry(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateWaterEntry(arg0, arg1);
      return result;
    }
  }
  async updateWeightEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateWeightEntry(arg0, arg1);
        return from_candid_opt_n95(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateWeightEntry(arg0, arg1);
      return from_candid_opt_n95(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateWorkoutEntry(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateWorkoutEntry(arg0, arg1);
        return from_candid_opt_n96(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateWorkoutEntry(arg0, arg1);
      return from_candid_opt_n96(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateWorkoutPlan(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateWorkoutPlan(arg0, to_candid_WorkoutPlanUpdate_n116(this._uploadFile, this._downloadFile, arg1));
        return from_candid_opt_n69(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateWorkoutPlan(arg0, to_candid_WorkoutPlanUpdate_n116(this._uploadFile, this._downloadFile, arg1));
      return from_candid_opt_n69(this._uploadFile, this._downloadFile, result);
    }
  }
  async upsertJournalEntry(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.upsertJournalEntry(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.upsertJournalEntry(arg0);
      return result;
    }
  }
  async upsertNutritionChecklist(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.upsertNutritionChecklist(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.upsertNutritionChecklist(arg0);
      return result;
    }
  }
  async upsertProfile(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.upsertProfile(to_candid_ProfileInput_n118(this._uploadFile, this._downloadFile, arg0));
        return from_candid_Profile_n89(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.upsertProfile(to_candid_ProfileInput_n118(this._uploadFile, this._downloadFile, arg0));
      return from_candid_Profile_n89(this._uploadFile, this._downloadFile, result);
    }
  }
}
function from_candid_AchievementEntry_n37(_uploadFile, _downloadFile, value) {
  return from_candid_record_n38(_uploadFile, _downloadFile, value);
}
function from_candid_AchievementId_n39(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n40(_uploadFile, _downloadFile, value);
}
function from_candid_ActivityEntry_n5(_uploadFile, _downloadFile, value) {
  return from_candid_record_n6(_uploadFile, _downloadFile, value);
}
function from_candid_ActivityType_n8(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n9(_uploadFile, _downloadFile, value);
}
function from_candid_FoodEntry_n15(_uploadFile, _downloadFile, value) {
  return from_candid_record_n16(_uploadFile, _downloadFile, value);
}
function from_candid_MealPlanEntry_n47(_uploadFile, _downloadFile, value) {
  return from_candid_record_n48(_uploadFile, _downloadFile, value);
}
function from_candid_MealPlanSlot_n50(_uploadFile, _downloadFile, value) {
  return from_candid_tuple_n51(_uploadFile, _downloadFile, value);
}
function from_candid_MealSlot_n52(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n18(_uploadFile, _downloadFile, value);
}
function from_candid_MealTime_n17(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n18(_uploadFile, _downloadFile, value);
}
function from_candid_PeriodEntry_n80(_uploadFile, _downloadFile, value) {
  return from_candid_record_n81(_uploadFile, _downloadFile, value);
}
function from_candid_PeriodIntensity_n85(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n86(_uploadFile, _downloadFile, value);
}
function from_candid_PeriodMood_n83(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n84(_uploadFile, _downloadFile, value);
}
function from_candid_PhotoEntry_n27(_uploadFile, _downloadFile, value) {
  return from_candid_record_n28(_uploadFile, _downloadFile, value);
}
function from_candid_Profile_n89(_uploadFile, _downloadFile, value) {
  return from_candid_record_n90(_uploadFile, _downloadFile, value);
}
function from_candid_SleepEntry_n32(_uploadFile, _downloadFile, value) {
  return from_candid_record_n33(_uploadFile, _downloadFile, value);
}
function from_candid_WeightUnit_n91(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n92(_uploadFile, _downloadFile, value);
}
function from_candid_WorkoutPlanDay_n64(_uploadFile, _downloadFile, value) {
  return from_candid_record_n65(_uploadFile, _downloadFile, value);
}
function from_candid_WorkoutPlanExercise_n67(_uploadFile, _downloadFile, value) {
  return from_candid_record_n68(_uploadFile, _downloadFile, value);
}
function from_candid_WorkoutPlan_n61(_uploadFile, _downloadFile, value) {
  return from_candid_record_n62(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n10(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n29(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n36(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_AchievementEntry_n37(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n69(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_WorkoutPlan_n61(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n7(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n71(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_ActivityEntry_n5(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n73(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_FoodEntry_n15(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n74(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n76(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n77(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_MealPlanEntry_n47(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n78(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n79(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_PeriodEntry_n80(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n82(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_PeriodMood_n83(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n87(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_PhotoEntry_n27(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n88(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Profile_n89(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n93(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_SleepEntry_n32(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n94(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n95(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n96(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_record_n16(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    userId: value.userId,
    date: value.date,
    fatG: value.fatG,
    calories: value.calories,
    createdAt: value.createdAt,
    photoUrl: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.photoUrl)),
    carbsG: value.carbsG,
    mealName: value.mealName,
    mealTime: from_candid_MealTime_n17(_uploadFile, _downloadFile, value.mealTime),
    proteinG: value.proteinG
  };
}
function from_candid_record_n28(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    weightAtTime: record_opt_to_undefined(from_candid_opt_n29(_uploadFile, _downloadFile, value.weightAtTime)),
    userId: value.userId,
    date: value.date,
    note: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.note)),
    createdAt: value.createdAt,
    photoUrl: value.photoUrl
  };
}
function from_candid_record_n33(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    userId: value.userId,
    date: value.date,
    createdAt: value.createdAt,
    hoursSlept: value.hoursSlept,
    energyLevel: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.energyLevel))
  };
}
function from_candid_record_n38(_uploadFile, _downloadFile, value) {
  return {
    id: from_candid_AchievementId_n39(_uploadFile, _downloadFile, value.id),
    dateStr: value.dateStr,
    userId: value.userId,
    earnedAt: value.earnedAt
  };
}
function from_candid_record_n48(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    totalProteinG: value.totalProteinG,
    weekStartDate: value.weekStartDate,
    userId: value.userId,
    name: value.name,
    createdAt: value.createdAt,
    totalFatG: value.totalFatG,
    totalKcal: value.totalKcal,
    slots: from_candid_vec_n49(_uploadFile, _downloadFile, value.slots),
    totalCarbsG: value.totalCarbsG
  };
}
function from_candid_record_n6(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    durationMins: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.durationMins)),
    activityType: from_candid_ActivityType_n8(_uploadFile, _downloadFile, value.activityType),
    userId: value.userId,
    date: value.date,
    createdAt: value.createdAt,
    steps: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.steps)),
    notes: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.notes))
  };
}
function from_candid_record_n62(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    days: from_candid_vec_n63(_uploadFile, _downloadFile, value.days),
    name: value.name,
    createdAt: value.createdAt,
    description: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.description)),
    isActive: value.isActive,
    updatedAt: value.updatedAt
  };
}
function from_candid_record_n65(_uploadFile, _downloadFile, value) {
  return {
    weekday: value.weekday,
    exercises: from_candid_vec_n66(_uploadFile, _downloadFile, value.exercises)
  };
}
function from_candid_record_n68(_uploadFile, _downloadFile, value) {
  return {
    exerciseId: value.exerciseId,
    reps: value.reps,
    sets: value.sets,
    durationMinutes: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.durationMinutes)),
    notes: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.notes)),
    exerciseName: value.exerciseName
  };
}
function from_candid_record_n81(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    durationDays: value.durationDays,
    userId: value.userId,
    mood: record_opt_to_undefined(from_candid_opt_n82(_uploadFile, _downloadFile, value.mood)),
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    notes: value.notes,
    crampsLevel: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.crampsLevel)),
    intensity: from_candid_PeriodIntensity_n85(_uploadFile, _downloadFile, value.intensity),
    startDate: value.startDate,
    flowNotes: record_opt_to_undefined(from_candid_opt_n10(_uploadFile, _downloadFile, value.flowNotes))
  };
}
function from_candid_record_n90(_uploadFile, _downloadFile, value) {
  return {
    proteinTarget: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.proteinTarget)),
    calorieTarget: value.calorieTarget,
    userId: value.userId,
    goalWeight: value.goalWeight,
    name: value.name,
    createdAt: value.createdAt,
    fatGoal: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.fatGoal)),
    carbsGoal: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.carbsGoal)),
    weightUnit: from_candid_WeightUnit_n91(_uploadFile, _downloadFile, value.weightUnit),
    updatedAt: value.updatedAt,
    waterGoal: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.waterGoal))
  };
}
function from_candid_tuple_n51(_uploadFile, _downloadFile, value) {
  return [
    value[0],
    from_candid_MealSlot_n52(_uploadFile, _downloadFile, value[1]),
    value[2],
    value[3],
    value[4],
    value[5],
    value[6]
  ];
}
function from_candid_variant_n18(_uploadFile, _downloadFile, value) {
  return "breakfast" in value ? "breakfast" : "lunch" in value ? "lunch" : "snack" in value ? "snack" : "dinner" in value ? "dinner" : value;
}
function from_candid_variant_n40(_uploadFile, _downloadFile, value) {
  return "sleep8hrs" in value ? "sleep8hrs" : "water50Glasses" in value ? "water50Glasses" : "streak30" in value ? "streak30" : "streak60" in value ? "streak60" : "firstPeriodLog" in value ? "firstPeriodLog" : "weeklyGoalMet" in value ? "weeklyGoalMet" : "mealPlan1" in value ? "mealPlan1" : "steps10k" in value ? "steps10k" : "firstSleep" in value ? "firstSleep" : "firstSteps" in value ? "firstSteps" : "firstWorkout" in value ? "firstWorkout" : "streak7" in value ? "streak7" : "photos5" in value ? "photos5" : "firstMeal" in value ? "firstMeal" : "firstPhoto" in value ? "firstPhoto" : value;
}
function from_candid_variant_n84(_uploadFile, _downloadFile, value) {
  return "Sad" in value ? "Sad" : "Irritable" in value ? "Irritable" : "Calm" in value ? "Calm" : "Tired" in value ? "Tired" : "Happy" in value ? "Happy" : "Anxious" in value ? "Anxious" : value;
}
function from_candid_variant_n86(_uploadFile, _downloadFile, value) {
  return "heavy" in value ? "heavy" : "light" in value ? "light" : "medium" in value ? "medium" : value;
}
function from_candid_variant_n9(_uploadFile, _downloadFile, value) {
  return "swimming" in value ? "swimming" : "other" in value ? "other" : "yoga" in value ? "yoga" : "walking" in value ? "walking" : "cycling" in value ? "cycling" : "running" in value ? "running" : value;
}
function from_candid_variant_n92(_uploadFile, _downloadFile, value) {
  return "kg" in value ? "kg" : "lbs" in value ? "lbs" : value;
}
function from_candid_vec_n100(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_PhotoEntry_n27(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n101(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_WorkoutPlan_n61(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n49(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MealPlanSlot_n50(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n63(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_WorkoutPlanDay_n64(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n66(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_WorkoutPlanExercise_n67(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n70(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ActivityEntry_n5(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n72(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_FoodEntry_n15(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n75(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_SleepEntry_n32(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n97(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_AchievementEntry_n37(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n98(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_MealPlanEntry_n47(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n99(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_PeriodEntry_n80(_uploadFile, _downloadFile, x));
}
function to_candid_AchievementId_n34(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n35(_uploadFile, _downloadFile, value);
}
function to_candid_ActivityEntryInput_n1(_uploadFile, _downloadFile, value) {
  return to_candid_record_n2(_uploadFile, _downloadFile, value);
}
function to_candid_ActivityEntryUpdate_n102(_uploadFile, _downloadFile, value) {
  return to_candid_record_n103(_uploadFile, _downloadFile, value);
}
function to_candid_ActivityType_n3(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n4(_uploadFile, _downloadFile, value);
}
function to_candid_FoodEntryInput_n11(_uploadFile, _downloadFile, value) {
  return to_candid_record_n12(_uploadFile, _downloadFile, value);
}
function to_candid_FoodEntryUpdate_n104(_uploadFile, _downloadFile, value) {
  return to_candid_record_n105(_uploadFile, _downloadFile, value);
}
function to_candid_MealPlanInput_n41(_uploadFile, _downloadFile, value) {
  return to_candid_record_n42(_uploadFile, _downloadFile, value);
}
function to_candid_MealPlanSlot_n44(_uploadFile, _downloadFile, value) {
  return to_candid_tuple_n45(_uploadFile, _downloadFile, value);
}
function to_candid_MealPlanUpdate_n108(_uploadFile, _downloadFile, value) {
  return to_candid_record_n109(_uploadFile, _downloadFile, value);
}
function to_candid_MealSlot_n46(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n14(_uploadFile, _downloadFile, value);
}
function to_candid_MealTime_n13(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n14(_uploadFile, _downloadFile, value);
}
function to_candid_PeriodEntryInput_n19(_uploadFile, _downloadFile, value) {
  return to_candid_record_n20(_uploadFile, _downloadFile, value);
}
function to_candid_PeriodIntensity_n23(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n24(_uploadFile, _downloadFile, value);
}
function to_candid_PeriodMood_n21(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n22(_uploadFile, _downloadFile, value);
}
function to_candid_PhotoEntryInput_n25(_uploadFile, _downloadFile, value) {
  return to_candid_record_n26(_uploadFile, _downloadFile, value);
}
function to_candid_ProfileInput_n118(_uploadFile, _downloadFile, value) {
  return to_candid_record_n119(_uploadFile, _downloadFile, value);
}
function to_candid_SleepEntryInput_n30(_uploadFile, _downloadFile, value) {
  return to_candid_record_n31(_uploadFile, _downloadFile, value);
}
function to_candid_SleepEntryUpdate_n114(_uploadFile, _downloadFile, value) {
  return to_candid_record_n115(_uploadFile, _downloadFile, value);
}
function to_candid_UpdateMachineWeightEntryInput_n106(_uploadFile, _downloadFile, value) {
  return to_candid_record_n107(_uploadFile, _downloadFile, value);
}
function to_candid_UpdatePeriodEntryInput_n110(_uploadFile, _downloadFile, value) {
  return to_candid_record_n111(_uploadFile, _downloadFile, value);
}
function to_candid_UpdatePhotoEntryInput_n112(_uploadFile, _downloadFile, value) {
  return to_candid_record_n113(_uploadFile, _downloadFile, value);
}
function to_candid_WeightUnit_n120(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n121(_uploadFile, _downloadFile, value);
}
function to_candid_WorkoutPlanDayInput_n56(_uploadFile, _downloadFile, value) {
  return to_candid_record_n57(_uploadFile, _downloadFile, value);
}
function to_candid_WorkoutPlanExerciseInput_n59(_uploadFile, _downloadFile, value) {
  return to_candid_record_n60(_uploadFile, _downloadFile, value);
}
function to_candid_WorkoutPlanInput_n53(_uploadFile, _downloadFile, value) {
  return to_candid_record_n54(_uploadFile, _downloadFile, value);
}
function to_candid_WorkoutPlanUpdate_n116(_uploadFile, _downloadFile, value) {
  return to_candid_record_n117(_uploadFile, _downloadFile, value);
}
function to_candid_record_n103(_uploadFile, _downloadFile, value) {
  return {
    durationMins: value.durationMins ? candid_some(value.durationMins) : candid_none(),
    activityType: value.activityType ? candid_some(to_candid_ActivityType_n3(_uploadFile, _downloadFile, value.activityType)) : candid_none(),
    steps: value.steps ? candid_some(value.steps) : candid_none(),
    notes: value.notes ? candid_some(value.notes) : candid_none()
  };
}
function to_candid_record_n105(_uploadFile, _downloadFile, value) {
  return {
    fatG: value.fatG,
    calories: value.calories,
    photoUrl: value.photoUrl ? candid_some(value.photoUrl) : candid_none(),
    carbsG: value.carbsG,
    mealName: value.mealName,
    mealTime: to_candid_MealTime_n13(_uploadFile, _downloadFile, value.mealTime),
    proteinG: value.proteinG
  };
}
function to_candid_record_n107(_uploadFile, _downloadFile, value) {
  return {
    date: value.date ? candid_some(value.date) : candid_none(),
    reps: value.reps ? candid_some(value.reps) : candid_none(),
    sets: value.sets ? candid_some(value.sets) : candid_none(),
    weightKg: value.weightKg ? candid_some(value.weightKg) : candid_none(),
    notes: value.notes ? candid_some(value.notes) : candid_none(),
    machineName: value.machineName ? candid_some(value.machineName) : candid_none()
  };
}
function to_candid_record_n109(_uploadFile, _downloadFile, value) {
  return {
    name: value.name ? candid_some(value.name) : candid_none(),
    slots: value.slots ? candid_some(to_candid_vec_n43(_uploadFile, _downloadFile, value.slots)) : candid_none()
  };
}
function to_candid_record_n111(_uploadFile, _downloadFile, value) {
  return {
    durationDays: value.durationDays ? candid_some(value.durationDays) : candid_none(),
    mood: value.mood ? candid_some(to_candid_PeriodMood_n21(_uploadFile, _downloadFile, value.mood)) : candid_none(),
    notes: value.notes ? candid_some(value.notes) : candid_none(),
    crampsLevel: value.crampsLevel ? candid_some(value.crampsLevel) : candid_none(),
    intensity: value.intensity ? candid_some(to_candid_PeriodIntensity_n23(_uploadFile, _downloadFile, value.intensity)) : candid_none(),
    startDate: value.startDate ? candid_some(value.startDate) : candid_none(),
    flowNotes: value.flowNotes ? candid_some(value.flowNotes) : candid_none()
  };
}
function to_candid_record_n113(_uploadFile, _downloadFile, value) {
  return {
    weightAtTime: value.weightAtTime ? candid_some(value.weightAtTime) : candid_none(),
    note: value.note ? candid_some(value.note) : candid_none()
  };
}
function to_candid_record_n115(_uploadFile, _downloadFile, value) {
  return {
    hoursSlept: value.hoursSlept ? candid_some(value.hoursSlept) : candid_none(),
    energyLevel: value.energyLevel ? candid_some(value.energyLevel) : candid_none()
  };
}
function to_candid_record_n117(_uploadFile, _downloadFile, value) {
  return {
    days: value.days ? candid_some(to_candid_vec_n55(_uploadFile, _downloadFile, value.days)) : candid_none(),
    name: value.name ? candid_some(value.name) : candid_none(),
    description: value.description ? candid_some(value.description) : candid_none()
  };
}
function to_candid_record_n119(_uploadFile, _downloadFile, value) {
  return {
    proteinTarget: value.proteinTarget ? candid_some(value.proteinTarget) : candid_none(),
    calorieTarget: value.calorieTarget,
    goalWeight: value.goalWeight,
    name: value.name,
    fatGoal: value.fatGoal ? candid_some(value.fatGoal) : candid_none(),
    carbsGoal: value.carbsGoal ? candid_some(value.carbsGoal) : candid_none(),
    weightUnit: to_candid_WeightUnit_n120(_uploadFile, _downloadFile, value.weightUnit),
    waterGoal: value.waterGoal ? candid_some(value.waterGoal) : candid_none()
  };
}
function to_candid_record_n12(_uploadFile, _downloadFile, value) {
  return {
    date: value.date,
    fatG: value.fatG,
    calories: value.calories,
    photoUrl: value.photoUrl ? candid_some(value.photoUrl) : candid_none(),
    carbsG: value.carbsG,
    mealName: value.mealName,
    mealTime: to_candid_MealTime_n13(_uploadFile, _downloadFile, value.mealTime),
    proteinG: value.proteinG
  };
}
function to_candid_record_n2(_uploadFile, _downloadFile, value) {
  return {
    durationMins: value.durationMins ? candid_some(value.durationMins) : candid_none(),
    activityType: to_candid_ActivityType_n3(_uploadFile, _downloadFile, value.activityType),
    date: value.date,
    steps: value.steps ? candid_some(value.steps) : candid_none(),
    notes: value.notes ? candid_some(value.notes) : candid_none()
  };
}
function to_candid_record_n20(_uploadFile, _downloadFile, value) {
  return {
    durationDays: value.durationDays,
    mood: value.mood ? candid_some(to_candid_PeriodMood_n21(_uploadFile, _downloadFile, value.mood)) : candid_none(),
    notes: value.notes,
    crampsLevel: value.crampsLevel ? candid_some(value.crampsLevel) : candid_none(),
    intensity: to_candid_PeriodIntensity_n23(_uploadFile, _downloadFile, value.intensity),
    startDate: value.startDate,
    flowNotes: value.flowNotes ? candid_some(value.flowNotes) : candid_none()
  };
}
function to_candid_record_n26(_uploadFile, _downloadFile, value) {
  return {
    weightAtTime: value.weightAtTime ? candid_some(value.weightAtTime) : candid_none(),
    date: value.date,
    note: value.note ? candid_some(value.note) : candid_none(),
    photoUrl: value.photoUrl
  };
}
function to_candid_record_n31(_uploadFile, _downloadFile, value) {
  return {
    date: value.date,
    hoursSlept: value.hoursSlept,
    energyLevel: value.energyLevel ? candid_some(value.energyLevel) : candid_none()
  };
}
function to_candid_record_n42(_uploadFile, _downloadFile, value) {
  return {
    weekStartDate: value.weekStartDate,
    name: value.name,
    slots: to_candid_vec_n43(_uploadFile, _downloadFile, value.slots)
  };
}
function to_candid_record_n54(_uploadFile, _downloadFile, value) {
  return {
    days: to_candid_vec_n55(_uploadFile, _downloadFile, value.days),
    name: value.name,
    description: value.description ? candid_some(value.description) : candid_none()
  };
}
function to_candid_record_n57(_uploadFile, _downloadFile, value) {
  return {
    weekday: value.weekday,
    exercises: to_candid_vec_n58(_uploadFile, _downloadFile, value.exercises)
  };
}
function to_candid_record_n60(_uploadFile, _downloadFile, value) {
  return {
    exerciseId: value.exerciseId,
    reps: value.reps,
    sets: value.sets,
    durationMinutes: value.durationMinutes ? candid_some(value.durationMinutes) : candid_none(),
    notes: value.notes ? candid_some(value.notes) : candid_none(),
    exerciseName: value.exerciseName
  };
}
function to_candid_tuple_n45(_uploadFile, _downloadFile, value) {
  return [
    value[0],
    to_candid_MealSlot_n46(_uploadFile, _downloadFile, value[1]),
    value[2],
    value[3],
    value[4],
    value[5],
    value[6]
  ];
}
function to_candid_variant_n121(_uploadFile, _downloadFile, value) {
  return value == "kg" ? {
    kg: null
  } : value == "lbs" ? {
    lbs: null
  } : value;
}
function to_candid_variant_n14(_uploadFile, _downloadFile, value) {
  return value == "breakfast" ? {
    breakfast: null
  } : value == "lunch" ? {
    lunch: null
  } : value == "snack" ? {
    snack: null
  } : value == "dinner" ? {
    dinner: null
  } : value;
}
function to_candid_variant_n22(_uploadFile, _downloadFile, value) {
  return value == "Sad" ? {
    Sad: null
  } : value == "Irritable" ? {
    Irritable: null
  } : value == "Calm" ? {
    Calm: null
  } : value == "Tired" ? {
    Tired: null
  } : value == "Happy" ? {
    Happy: null
  } : value == "Anxious" ? {
    Anxious: null
  } : value;
}
function to_candid_variant_n24(_uploadFile, _downloadFile, value) {
  return value == "heavy" ? {
    heavy: null
  } : value == "light" ? {
    light: null
  } : value == "medium" ? {
    medium: null
  } : value;
}
function to_candid_variant_n35(_uploadFile, _downloadFile, value) {
  return value == "sleep8hrs" ? {
    sleep8hrs: null
  } : value == "water50Glasses" ? {
    water50Glasses: null
  } : value == "streak30" ? {
    streak30: null
  } : value == "streak60" ? {
    streak60: null
  } : value == "firstPeriodLog" ? {
    firstPeriodLog: null
  } : value == "weeklyGoalMet" ? {
    weeklyGoalMet: null
  } : value == "mealPlan1" ? {
    mealPlan1: null
  } : value == "steps10k" ? {
    steps10k: null
  } : value == "firstSleep" ? {
    firstSleep: null
  } : value == "firstSteps" ? {
    firstSteps: null
  } : value == "firstWorkout" ? {
    firstWorkout: null
  } : value == "streak7" ? {
    streak7: null
  } : value == "photos5" ? {
    photos5: null
  } : value == "firstMeal" ? {
    firstMeal: null
  } : value == "firstPhoto" ? {
    firstPhoto: null
  } : value;
}
function to_candid_variant_n4(_uploadFile, _downloadFile, value) {
  return value == "swimming" ? {
    swimming: null
  } : value == "other" ? {
    other: null
  } : value == "yoga" ? {
    yoga: null
  } : value == "walking" ? {
    walking: null
  } : value == "cycling" ? {
    cycling: null
  } : value == "running" ? {
    running: null
  } : value;
}
function to_candid_vec_n43(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_MealPlanSlot_n44(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n55(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_WorkoutPlanDayInput_n56(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n58(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_WorkoutPlanExerciseInput_n59(_uploadFile, _downloadFile, x));
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
function useBackendActor() {
  return useActor(createActor);
}
function toBackendIntensity(intensity) {
  return intensity;
}
function fromBackendIntensity(intensity) {
  return intensity;
}
function toBackendMood(mood) {
  return mood;
}
function fromBackendMood(mood) {
  return mood;
}
function useWeightEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["weightEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listWeightEntries();
      return raw;
    },
    enabled: !!actor && !isFetching
  });
}
function useWeightLast30Days() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["weightLast30Days"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getWeightLast30Days();
      return raw;
    },
    enabled: !!actor && !isFetching
  });
}
function useAddWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (entry) => {
      if (!actor) throw new Error("Not connected");
      return actor.addWeightEntry(entry);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["weightEntries"] });
      qc.invalidateQueries({ queryKey: ["weightLast30Days"] });
    }
  });
}
function useDeleteWeightEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteWeightEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["weightEntries"] });
      qc.invalidateQueries({ queryKey: ["weightLast30Days"] });
    }
  });
}
function useFoodEntriesByDate(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["foodEntries", date],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getFoodEntriesByDate(date);
      return raw;
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useAddFoodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (entry) => {
      if (!actor) throw new Error("Not connected");
      return actor.addFoodEntry(entry);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["foodEntries", vars.date] });
    }
  });
}
function useDeleteFoodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteFoodEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["foodEntries", vars.date] });
    }
  });
}
function useAnalyzeFoodPhoto() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      const raw = await actor.analyzeFoodPhoto(vars.photoBase64, vars.mediaType);
      return {
        foodName: raw.foodName,
        calories: Number(raw.calories),
        proteinG: raw.proteinG,
        carbsG: raw.carbsG,
        fatG: raw.fatG,
        confidence: raw.confidence
      };
    }
  });
}
function useWorkoutEntriesByDate(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["workoutEntries", date],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getWorkoutEntriesByDate(date);
      return raw;
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useAddWorkoutEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (entry) => {
      if (!actor) throw new Error("Not connected");
      return actor.addWorkoutEntry(entry);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["workoutEntries", vars.date] });
    }
  });
}
function useDeleteWorkoutEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteWorkoutEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["workoutEntries", vars.date] });
    }
  });
}
function useNutritionChecklist(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["nutritionChecklist", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getNutritionChecklist(date);
      return raw ?? null;
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useUpsertNutritionChecklist() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (checklist) => {
      if (!actor) throw new Error("Not connected");
      return actor.upsertNutritionChecklist(checklist);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["nutritionChecklist", vars.date] });
    }
  });
}
function useProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getProfile();
      return raw ?? null;
    },
    enabled: !!actor && !isFetching
  });
}
function useUpsertProfile() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile) => {
      if (!actor) throw new Error("Not connected");
      return actor.upsertProfile(profile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["profile"] });
    }
  });
}
function useStreak() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["streak"],
    queryFn: async () => {
      if (!actor) return 0;
      const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      const raw = await actor.getStreak(today);
      return Number(raw);
    },
    enabled: !!actor && !isFetching
  });
}
function usePeriodEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["periodEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listPeriodEntries();
      return raw.map((e) => ({
        id: String(e.id),
        startDate: e.startDate,
        durationDays: Number(e.durationDays),
        intensity: fromBackendIntensity(e.intensity),
        notes: e.notes,
        crampsLevel: e.crampsLevel !== void 0 ? Number(e.crampsLevel) : void 0,
        mood: e.mood !== void 0 ? fromBackendMood(e.mood) : void 0,
        flowNotes: e.flowNotes
      })).sort(
        (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      );
    },
    enabled: !!actor && !isFetching
  });
}
function useAddPeriodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.addPeriodEntry({
        startDate: input.startDate,
        durationDays: BigInt(input.durationDays),
        intensity: toBackendIntensity(input.intensity),
        notes: input.notes,
        crampsLevel: input.crampsLevel !== void 0 ? BigInt(input.crampsLevel) : void 0,
        mood: input.mood !== void 0 ? toBackendMood(input.mood) : void 0,
        flowNotes: input.flowNotes
      });
      return String(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["periodEntries"] });
    }
  });
}
function useDeletePeriodEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePeriodEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["periodEntries"] });
    }
  });
}
function useWaterEntryByDate(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["waterEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getWaterEntryByDate(date);
      if (!raw) return null;
      return {
        id: String(raw.id),
        date: raw.date,
        glasses: Number(raw.glasses)
      };
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useAddWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.addWaterEntry({ date: input.date, glasses: BigInt(input.glasses) });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["waterEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
    }
  });
}
function useUpdateWaterEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateWaterEntry(BigInt(vars.id), BigInt(vars.glasses));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["waterEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["waterEntries"] });
    }
  });
}
function useJournalEntryByDate(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["journalEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getJournalEntryByDate(date);
      if (!raw) return null;
      return { id: String(raw.id), date: raw.date, content: raw.content };
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useUpsertJournalEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.upsertJournalEntry(input);
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["journalEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["journalEntries"] });
    }
  });
}
function useListPhotoEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["photoEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listPhotoEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        photoUrl: e.photoUrl,
        note: e.note,
        weightAtTime: e.weightAtTime
      })).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    },
    enabled: !!actor && !isFetching
  });
}
function useAddPhotoEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const raw = await actor.addPhotoEntry(input);
      return {
        id: String(raw.id),
        date: raw.date,
        photoUrl: raw.photoUrl,
        note: raw.note,
        weightAtTime: raw.weightAtTime
      };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoEntries"] });
    }
  });
}
function useDeletePhotoEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePhotoEntry(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoEntries"] });
    }
  });
}
function useSleepEntryByDate(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["sleepEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getSleepEntryByDate(date);
      if (!raw) return null;
      return {
        id: String(raw.id),
        date: raw.date,
        hoursSlept: raw.hoursSlept,
        energyLevel: raw.energyLevel !== void 0 ? Number(raw.energyLevel) : void 0
      };
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useListSleepEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["sleepEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listSleepEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        hoursSlept: e.hoursSlept,
        energyLevel: e.energyLevel !== void 0 ? Number(e.energyLevel) : void 0
      }));
    },
    enabled: !!actor && !isFetching
  });
}
function useSleepLast30Days() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["sleepLast30Days"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getLast30DaysSleep();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        hoursSlept: e.hoursSlept,
        energyLevel: e.energyLevel !== void 0 ? Number(e.energyLevel) : void 0
      }));
    },
    enabled: !!actor && !isFetching
  });
}
function useAddSleepEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.addSleepEntry({
        date: input.date,
        hoursSlept: input.hoursSlept,
        energyLevel: input.energyLevel !== void 0 ? BigInt(input.energyLevel) : void 0
      });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["sleepEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["sleepEntries"] });
      qc.invalidateQueries({ queryKey: ["sleepLast30Days"] });
    }
  });
}
function useDeleteSleepEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteSleepEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["sleepEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["sleepEntries"] });
      qc.invalidateQueries({ queryKey: ["sleepLast30Days"] });
    }
  });
}
function useActivityEntryByDate(date) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["activityEntry", date],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getActivityEntriesByDate(date);
      if (!raw) return null;
      return {
        id: String(raw.id),
        date: raw.date,
        activityType: raw.activityType,
        steps: raw.steps !== void 0 ? Number(raw.steps) : void 0,
        durationMins: Number(raw.durationMins),
        notes: raw.notes
      };
    },
    enabled: !!actor && !isFetching && !!date
  });
}
function useListActivityEntries() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["activityEntries"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listActivityEntries();
      return raw.map((e) => ({
        id: String(e.id),
        date: e.date,
        activityType: e.activityType,
        steps: e.steps !== void 0 ? Number(e.steps) : void 0,
        durationMins: Number(e.durationMins),
        notes: e.notes
      }));
    },
    enabled: !!actor && !isFetching
  });
}
function useAddActivityEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const id = await actor.addActivityEntry({
        date: input.date,
        activityType: input.activityType,
        steps: input.steps !== void 0 ? BigInt(input.steps) : void 0,
        durationMins: BigInt(input.durationMins),
        notes: input.notes
      });
      return String(id);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["activityEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["activityEntries"] });
    }
  });
}
function useDeleteActivityEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteActivityEntry(BigInt(vars.id));
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["activityEntry", vars.date] });
      qc.invalidateQueries({ queryKey: ["activityEntries"] });
    }
  });
}
function useListAchievements() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["achievements"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listAchievements();
      return raw.map((e) => ({
        id: e.id,
        name: e.id,
        // enriched by component layer
        description: "",
        earnedAt: new Date(Number(e.earnedAt) / 1e6).toISOString(),
        emoji: "🏆"
      }));
    },
    enabled: !!actor && !isFetching
  });
}
function fromBackendMealPlan(raw) {
  const dailyTotals = {};
  for (const [date, totals] of raw.dailyTotals) {
    dailyTotals[date] = {
      kcal: Number(totals.kcal),
      protein: totals.protein,
      carbs: totals.carbs,
      fat: totals.fat
    };
  }
  return {
    id: String(raw.id),
    name: raw.name,
    weekStartDate: raw.weekStartDate,
    slots: raw.slots.map((s) => ({
      date: s.date,
      slotType: s.slotType,
      mealName: s.mealName,
      kcal: Number(s.kcal),
      protein: s.protein,
      carbs: s.carbs,
      fat: s.fat
    })),
    dailyTotals
  };
}
function toBackendSlots(slots) {
  return slots.map((s) => ({
    date: s.date,
    slotType: s.slotType,
    mealName: s.mealName,
    kcal: BigInt(s.kcal),
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat
  }));
}
function useListMealPlans() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["mealPlans"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listMealPlans();
      return raw.map(fromBackendMealPlan);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateMealPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const raw = await actor.createMealPlan({
        name: input.name,
        weekStartDate: input.weekStartDate,
        slots: toBackendSlots(input.slots)
      });
      return fromBackendMealPlan(raw);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mealPlans"] });
    }
  });
}
function useUpdateMealPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateMealPlan(BigInt(vars.id), {
        name: vars.input.name,
        weekStartDate: vars.input.weekStartDate,
        slots: vars.input.slots ? toBackendSlots(vars.input.slots) : void 0
      });
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["mealPlan", vars.id] });
      qc.invalidateQueries({ queryKey: ["mealPlans"] });
    }
  });
}
function useDeleteMealPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteMealPlan(BigInt(id));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mealPlans"] });
    }
  });
}
function fromBackendWorkoutPlan(raw) {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    isActive: raw.isActive,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    days: raw.days.map((d) => ({
      weekday: d.weekday,
      exercises: d.exercises.map((e) => ({
        exerciseId: e.exerciseId,
        exerciseName: e.exerciseName,
        sets: Number(e.sets),
        reps: e.reps,
        durationMinutes: e.durationMinutes !== void 0 ? Number(e.durationMinutes) : void 0,
        notes: e.notes
      }))
    }))
  };
}
function toBackendWorkoutPlanDays(days) {
  return days.map((d) => ({
    weekday: d.weekday,
    exercises: d.exercises.map((e) => ({
      exerciseId: e.exerciseId,
      exerciseName: e.exerciseName,
      sets: BigInt(e.sets),
      reps: e.reps,
      durationMinutes: e.durationMinutes !== void 0 ? BigInt(e.durationMinutes) : void 0,
      notes: e.notes
    }))
  }));
}
function useListWorkoutPlans() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["workoutPlans"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.listWorkoutPlans();
      return raw.map(fromBackendWorkoutPlan);
    },
    enabled: !!actor && !isFetching
  });
}
function useGetActiveWorkoutPlan() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["activeWorkoutPlan"],
    queryFn: async () => {
      if (!actor) return null;
      const raw = await actor.getActiveWorkoutPlan();
      if (!raw) return null;
      return fromBackendWorkoutPlan(raw);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      const raw = await actor.createWorkoutPlan({
        name: input.name,
        description: input.description,
        days: toBackendWorkoutPlanDays(input.days)
      });
      return fromBackendWorkoutPlan(raw);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    }
  });
}
function useUpdateWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      if (!actor) throw new Error("Not connected");
      const raw = await actor.updateWorkoutPlan(vars.id, {
        name: vars.input.name,
        description: vars.input.description,
        days: vars.input.days ? toBackendWorkoutPlanDays(vars.input.days) : void 0
      });
      if (!raw) return null;
      return fromBackendWorkoutPlan(raw);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    }
  });
}
function useDeleteWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (planId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteWorkoutPlan(planId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    }
  });
}
function useSetActiveWorkoutPlan() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (planId) => {
      if (!actor) throw new Error("Not connected");
      return actor.setActiveWorkoutPlan(planId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workoutPlans"] });
      qc.invalidateQueries({ queryKey: ["activeWorkoutPlan"] });
    }
  });
}
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive$1.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a2;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a2 = props.onMouseDown) == null ? void 0 : _a2.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
  return function handleEvent(event) {
    originalEventHandler == null ? void 0 : originalEventHandler(event);
    if (checkForDefaultPrevented === false || !event.defaultPrevented) {
      return ourEventHandler == null ? void 0 : ourEventHandler(event);
    }
  };
}
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      var _a2;
      const { scope, children, ...context } = props;
      const Context = ((_a2 = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a2[index]) || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      var _a2;
      const Context = ((_a2 = scope == null ? void 0 : scope[scopeName]) == null ? void 0 : _a2[index]) || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = (scope == null ? void 0 : scope[scopeName]) || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
var useLayoutEffect2 = (globalThis == null ? void 0 : globalThis.document) ? reactExports.useLayoutEffect : () => {
};
var useInsertionEffect = React[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
function useControllableState({
  prop,
  defaultProp,
  onChange = () => {
  },
  caller
}) {
  const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
    defaultProp,
    onChange
  });
  const isControlled = prop !== void 0;
  const value = isControlled ? prop : uncontrolledProp;
  {
    const isControlledRef = reactExports.useRef(prop !== void 0);
    reactExports.useEffect(() => {
      const wasControlled = isControlledRef.current;
      if (wasControlled !== isControlled) {
        const from = wasControlled ? "controlled" : "uncontrolled";
        const to = isControlled ? "controlled" : "uncontrolled";
        console.warn(
          `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        );
      }
      isControlledRef.current = isControlled;
    }, [isControlled, caller]);
  }
  const setValue = reactExports.useCallback(
    (nextValue) => {
      var _a2;
      if (isControlled) {
        const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
        if (value2 !== prop) {
          (_a2 = onChangeRef.current) == null ? void 0 : _a2.call(onChangeRef, value2);
        }
      } else {
        setUncontrolledProp(nextValue);
      }
    },
    [isControlled, prop, setUncontrolledProp, onChangeRef]
  );
  return [value, setValue];
}
function useUncontrolledState({
  defaultProp,
  onChange
}) {
  const [value, setValue] = reactExports.useState(defaultProp);
  const prevValueRef = reactExports.useRef(value);
  const onChangeRef = reactExports.useRef(onChange);
  useInsertionEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  reactExports.useEffect(() => {
    var _a2;
    if (prevValueRef.current !== value) {
      (_a2 = onChangeRef.current) == null ? void 0 : _a2.call(onChangeRef, value);
      prevValueRef.current = value;
    }
  }, [value, prevValueRef]);
  return [value, setValue, onChangeRef];
}
function isFunction(value) {
  return typeof value === "function";
}
function usePrevious(value) {
  const ref = reactExports.useRef({ value, previous: value });
  return reactExports.useMemo(() => {
    if (ref.current.value !== value) {
      ref.current.previous = ref.current.value;
      ref.current.value = value;
    }
    return ref.current.previous;
  }, [value]);
}
function useSize(element) {
  const [size, setSize] = reactExports.useState(void 0);
  useLayoutEffect2(() => {
    if (element) {
      setSize({ width: element.offsetWidth, height: element.offsetHeight });
      const resizeObserver = new ResizeObserver((entries) => {
        if (!Array.isArray(entries)) {
          return;
        }
        if (!entries.length) {
          return;
        }
        const entry = entries[0];
        let width;
        let height;
        if ("borderBoxSize" in entry) {
          const borderSizeEntry = entry["borderBoxSize"];
          const borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
          width = borderSize["inlineSize"];
          height = borderSize["blockSize"];
        } else {
          width = element.offsetWidth;
          height = element.offsetHeight;
        }
        setSize({ width, height });
      });
      resizeObserver.observe(element, { box: "border-box" });
      return () => resizeObserver.unobserve(element);
    } else {
      setSize(void 0);
    }
  }, [element]);
  return size;
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    const { children, ...slotProps } = props;
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    const { children, ...slotProps } = props;
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef(element) {
  var _a2, _b2;
  let getter = (_a2 = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a2.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b2 = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b2.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = /* @__PURE__ */ createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
function dispatchDiscreteCustomEvent(target, event) {
  if (target) reactDomExports.flushSync(() => target.dispatchEvent(event));
}
var jt = (n) => {
  switch (n) {
    case "success":
      return ee;
    case "info":
      return ae;
    case "warning":
      return oe;
    case "error":
      return se;
    default:
      return null;
  }
}, te = Array(12).fill(0), Yt = ({ visible: n, className: e }) => React2.createElement("div", { className: ["sonner-loading-wrapper", e].filter(Boolean).join(" "), "data-visible": n }, React2.createElement("div", { className: "sonner-spinner" }, te.map((t, a) => React2.createElement("div", { className: "sonner-loading-bar", key: `spinner-bar-${a}` })))), ee = React2.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, React2.createElement("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z", clipRule: "evenodd" })), oe = React2.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", height: "20", width: "20" }, React2.createElement("path", { fillRule: "evenodd", d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z", clipRule: "evenodd" })), ae = React2.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, React2.createElement("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z", clipRule: "evenodd" })), se = React2.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor", height: "20", width: "20" }, React2.createElement("path", { fillRule: "evenodd", d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z", clipRule: "evenodd" })), Ot = React2.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }, React2.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), React2.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }));
var Ft = () => {
  let [n, e] = React2.useState(document.hidden);
  return React2.useEffect(() => {
    let t = () => {
      e(document.hidden);
    };
    return document.addEventListener("visibilitychange", t), () => window.removeEventListener("visibilitychange", t);
  }, []), n;
};
var bt = 1, yt = class {
  constructor() {
    this.subscribe = (e) => (this.subscribers.push(e), () => {
      let t = this.subscribers.indexOf(e);
      this.subscribers.splice(t, 1);
    });
    this.publish = (e) => {
      this.subscribers.forEach((t) => t(e));
    };
    this.addToast = (e) => {
      this.publish(e), this.toasts = [...this.toasts, e];
    };
    this.create = (e) => {
      var S;
      let { message: t, ...a } = e, u = typeof (e == null ? void 0 : e.id) == "number" || ((S = e.id) == null ? void 0 : S.length) > 0 ? e.id : bt++, f = this.toasts.find((g) => g.id === u), w = e.dismissible === void 0 ? true : e.dismissible;
      return this.dismissedToasts.has(u) && this.dismissedToasts.delete(u), f ? this.toasts = this.toasts.map((g) => g.id === u ? (this.publish({ ...g, ...e, id: u, title: t }), { ...g, ...e, id: u, dismissible: w, title: t }) : g) : this.addToast({ title: t, ...a, dismissible: w, id: u }), u;
    };
    this.dismiss = (e) => (this.dismissedToasts.add(e), e || this.toasts.forEach((t) => {
      this.subscribers.forEach((a) => a({ id: t.id, dismiss: true }));
    }), this.subscribers.forEach((t) => t({ id: e, dismiss: true })), e);
    this.message = (e, t) => this.create({ ...t, message: e });
    this.error = (e, t) => this.create({ ...t, message: e, type: "error" });
    this.success = (e, t) => this.create({ ...t, type: "success", message: e });
    this.info = (e, t) => this.create({ ...t, type: "info", message: e });
    this.warning = (e, t) => this.create({ ...t, type: "warning", message: e });
    this.loading = (e, t) => this.create({ ...t, type: "loading", message: e });
    this.promise = (e, t) => {
      if (!t) return;
      let a;
      t.loading !== void 0 && (a = this.create({ ...t, promise: e, type: "loading", message: t.loading, description: typeof t.description != "function" ? t.description : void 0 }));
      let u = e instanceof Promise ? e : e(), f = a !== void 0, w, S = u.then(async (i) => {
        if (w = ["resolve", i], React2.isValidElement(i)) f = false, this.create({ id: a, type: "default", message: i });
        else if (ie(i) && !i.ok) {
          f = false;
          let T = typeof t.error == "function" ? await t.error(`HTTP error! status: ${i.status}`) : t.error, F = typeof t.description == "function" ? await t.description(`HTTP error! status: ${i.status}`) : t.description;
          this.create({ id: a, type: "error", message: T, description: F });
        } else if (t.success !== void 0) {
          f = false;
          let T = typeof t.success == "function" ? await t.success(i) : t.success, F = typeof t.description == "function" ? await t.description(i) : t.description;
          this.create({ id: a, type: "success", message: T, description: F });
        }
      }).catch(async (i) => {
        if (w = ["reject", i], t.error !== void 0) {
          f = false;
          let D = typeof t.error == "function" ? await t.error(i) : t.error, T = typeof t.description == "function" ? await t.description(i) : t.description;
          this.create({ id: a, type: "error", message: D, description: T });
        }
      }).finally(() => {
        var i;
        f && (this.dismiss(a), a = void 0), (i = t.finally) == null || i.call(t);
      }), g = () => new Promise((i, D) => S.then(() => w[0] === "reject" ? D(w[1]) : i(w[1])).catch(D));
      return typeof a != "string" && typeof a != "number" ? { unwrap: g } : Object.assign(a, { unwrap: g });
    };
    this.custom = (e, t) => {
      let a = (t == null ? void 0 : t.id) || bt++;
      return this.create({ jsx: e(a), id: a, ...t }), a;
    };
    this.getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
    this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}, v = new yt(), ne = (n, e) => {
  let t = (e == null ? void 0 : e.id) || bt++;
  return v.addToast({ title: n, ...e, id: t }), t;
}, ie = (n) => n && typeof n == "object" && "ok" in n && typeof n.ok == "boolean" && "status" in n && typeof n.status == "number", le = ne, ce = () => v.toasts, de = () => v.getActiveToasts(), ue = Object.assign(le, { success: v.success, info: v.info, warning: v.warning, error: v.error, custom: v.custom, message: v.message, promise: v.promise, dismiss: v.dismiss, loading: v.loading }, { getHistory: ce, getToasts: de });
function wt(n, { insertAt: e } = {}) {
  if (typeof document == "undefined") return;
  let t = document.head || document.getElementsByTagName("head")[0], a = document.createElement("style");
  a.type = "text/css", e === "top" && t.firstChild ? t.insertBefore(a, t.firstChild) : t.appendChild(a), a.styleSheet ? a.styleSheet.cssText = n : a.appendChild(document.createTextNode(n));
}
wt(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function tt(n) {
  return n.label !== void 0;
}
var pe = 3, me = "32px", ge = "16px", Wt = 4e3, he = 356, be = 14, ye = 20, we = 200;
function M(...n) {
  return n.filter(Boolean).join(" ");
}
function xe(n) {
  let [e, t] = n.split("-"), a = [];
  return e && a.push(e), t && a.push(t), a;
}
var ve = (n) => {
  var Dt, Pt, Nt, Bt, Ct, kt, It, Mt, Ht, At, Lt;
  let { invert: e, toast: t, unstyled: a, interacting: u, setHeights: f, visibleToasts: w, heights: S, index: g, toasts: i, expanded: D, removeToast: T, defaultRichColors: F, closeButton: et, style: ut, cancelButtonStyle: ft, actionButtonStyle: l, className: ot = "", descriptionClassName: at = "", duration: X, position: st, gap: pt, loadingIcon: rt, expandByDefault: B, classNames: s, icons: P, closeButtonAriaLabel: nt = "Close toast", pauseWhenPageIsHidden: it } = n, [Y, C] = React2.useState(null), [lt, J] = React2.useState(null), [W, H] = React2.useState(false), [A, mt] = React2.useState(false), [L, z] = React2.useState(false), [ct, d] = React2.useState(false), [h, y] = React2.useState(false), [R, j] = React2.useState(0), [p, _] = React2.useState(0), O = React2.useRef(t.duration || X || Wt), G = React2.useRef(null), k = React2.useRef(null), Vt = g === 0, Ut = g + 1 <= w, N = t.type, V = t.dismissible !== false, Kt = t.className || "", Xt = t.descriptionClassName || "", dt = React2.useMemo(() => S.findIndex((r) => r.toastId === t.id) || 0, [S, t.id]), Jt = React2.useMemo(() => {
    var r;
    return (r = t.closeButton) != null ? r : et;
  }, [t.closeButton, et]), Tt = React2.useMemo(() => t.duration || X || Wt, [t.duration, X]), gt = React2.useRef(0), U = React2.useRef(0), St = React2.useRef(0), K = React2.useRef(null), [Gt, Qt] = st.split("-"), Rt = React2.useMemo(() => S.reduce((r, m, c) => c >= dt ? r : r + m.height, 0), [S, dt]), Et = Ft(), qt = t.invert || e, ht = N === "loading";
  U.current = React2.useMemo(() => dt * pt + Rt, [dt, Rt]), React2.useEffect(() => {
    O.current = Tt;
  }, [Tt]), React2.useEffect(() => {
    H(true);
  }, []), React2.useEffect(() => {
    let r = k.current;
    if (r) {
      let m = r.getBoundingClientRect().height;
      return _(m), f((c) => [{ toastId: t.id, height: m, position: t.position }, ...c]), () => f((c) => c.filter((b) => b.toastId !== t.id));
    }
  }, [f, t.id]), React2.useLayoutEffect(() => {
    if (!W) return;
    let r = k.current, m = r.style.height;
    r.style.height = "auto";
    let c = r.getBoundingClientRect().height;
    r.style.height = m, _(c), f((b) => b.find((x) => x.toastId === t.id) ? b.map((x) => x.toastId === t.id ? { ...x, height: c } : x) : [{ toastId: t.id, height: c, position: t.position }, ...b]);
  }, [W, t.title, t.description, f, t.id]);
  let $ = React2.useCallback(() => {
    mt(true), j(U.current), f((r) => r.filter((m) => m.toastId !== t.id)), setTimeout(() => {
      T(t);
    }, we);
  }, [t, T, f, U]);
  React2.useEffect(() => {
    if (t.promise && N === "loading" || t.duration === 1 / 0 || t.type === "loading") return;
    let r;
    return D || u || it && Et ? (() => {
      if (St.current < gt.current) {
        let b = (/* @__PURE__ */ new Date()).getTime() - gt.current;
        O.current = O.current - b;
      }
      St.current = (/* @__PURE__ */ new Date()).getTime();
    })() : (() => {
      O.current !== 1 / 0 && (gt.current = (/* @__PURE__ */ new Date()).getTime(), r = setTimeout(() => {
        var b;
        (b = t.onAutoClose) == null || b.call(t, t), $();
      }, O.current));
    })(), () => clearTimeout(r);
  }, [D, u, t, N, it, Et, $]), React2.useEffect(() => {
    t.delete && $();
  }, [$, t.delete]);
  function Zt() {
    var r, m, c;
    return P != null && P.loading ? React2.createElement("div", { className: M(s == null ? void 0 : s.loader, (r = t == null ? void 0 : t.classNames) == null ? void 0 : r.loader, "sonner-loader"), "data-visible": N === "loading" }, P.loading) : rt ? React2.createElement("div", { className: M(s == null ? void 0 : s.loader, (m = t == null ? void 0 : t.classNames) == null ? void 0 : m.loader, "sonner-loader"), "data-visible": N === "loading" }, rt) : React2.createElement(Yt, { className: M(s == null ? void 0 : s.loader, (c = t == null ? void 0 : t.classNames) == null ? void 0 : c.loader), visible: N === "loading" });
  }
  return React2.createElement("li", { tabIndex: 0, ref: k, className: M(ot, Kt, s == null ? void 0 : s.toast, (Dt = t == null ? void 0 : t.classNames) == null ? void 0 : Dt.toast, s == null ? void 0 : s.default, s == null ? void 0 : s[N], (Pt = t == null ? void 0 : t.classNames) == null ? void 0 : Pt[N]), "data-sonner-toast": "", "data-rich-colors": (Nt = t.richColors) != null ? Nt : F, "data-styled": !(t.jsx || t.unstyled || a), "data-mounted": W, "data-promise": !!t.promise, "data-swiped": h, "data-removed": A, "data-visible": Ut, "data-y-position": Gt, "data-x-position": Qt, "data-index": g, "data-front": Vt, "data-swiping": L, "data-dismissible": V, "data-type": N, "data-invert": qt, "data-swipe-out": ct, "data-swipe-direction": lt, "data-expanded": !!(D || B && W), style: { "--index": g, "--toasts-before": g, "--z-index": i.length - g, "--offset": `${A ? R : U.current}px`, "--initial-height": B ? "auto" : `${p}px`, ...ut, ...t.style }, onDragEnd: () => {
    z(false), C(null), K.current = null;
  }, onPointerDown: (r) => {
    ht || !V || (G.current = /* @__PURE__ */ new Date(), j(U.current), r.target.setPointerCapture(r.pointerId), r.target.tagName !== "BUTTON" && (z(true), K.current = { x: r.clientX, y: r.clientY }));
  }, onPointerUp: () => {
    var x, Q, q, Z;
    if (ct || !V) return;
    K.current = null;
    let r = Number(((x = k.current) == null ? void 0 : x.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0), m = Number(((Q = k.current) == null ? void 0 : Q.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0), c = (/* @__PURE__ */ new Date()).getTime() - ((q = G.current) == null ? void 0 : q.getTime()), b = Y === "x" ? r : m, I = Math.abs(b) / c;
    if (Math.abs(b) >= ye || I > 0.11) {
      j(U.current), (Z = t.onDismiss) == null || Z.call(t, t), J(Y === "x" ? r > 0 ? "right" : "left" : m > 0 ? "down" : "up"), $(), d(true), y(false);
      return;
    }
    z(false), C(null);
  }, onPointerMove: (r) => {
    var Q, q, Z, zt;
    if (!K.current || !V || ((Q = window.getSelection()) == null ? void 0 : Q.toString().length) > 0) return;
    let c = r.clientY - K.current.y, b = r.clientX - K.current.x, I = (q = n.swipeDirections) != null ? q : xe(st);
    !Y && (Math.abs(b) > 1 || Math.abs(c) > 1) && C(Math.abs(b) > Math.abs(c) ? "x" : "y");
    let x = { x: 0, y: 0 };
    Y === "y" ? (I.includes("top") || I.includes("bottom")) && (I.includes("top") && c < 0 || I.includes("bottom") && c > 0) && (x.y = c) : Y === "x" && (I.includes("left") || I.includes("right")) && (I.includes("left") && b < 0 || I.includes("right") && b > 0) && (x.x = b), (Math.abs(x.x) > 0 || Math.abs(x.y) > 0) && y(true), (Z = k.current) == null || Z.style.setProperty("--swipe-amount-x", `${x.x}px`), (zt = k.current) == null || zt.style.setProperty("--swipe-amount-y", `${x.y}px`);
  } }, Jt && !t.jsx ? React2.createElement("button", { "aria-label": nt, "data-disabled": ht, "data-close-button": true, onClick: ht || !V ? () => {
  } : () => {
    var r;
    $(), (r = t.onDismiss) == null || r.call(t, t);
  }, className: M(s == null ? void 0 : s.closeButton, (Bt = t == null ? void 0 : t.classNames) == null ? void 0 : Bt.closeButton) }, (Ct = P == null ? void 0 : P.close) != null ? Ct : Ot) : null, t.jsx || reactExports.isValidElement(t.title) ? t.jsx ? t.jsx : typeof t.title == "function" ? t.title() : t.title : React2.createElement(React2.Fragment, null, N || t.icon || t.promise ? React2.createElement("div", { "data-icon": "", className: M(s == null ? void 0 : s.icon, (kt = t == null ? void 0 : t.classNames) == null ? void 0 : kt.icon) }, t.promise || t.type === "loading" && !t.icon ? t.icon || Zt() : null, t.type !== "loading" ? t.icon || (P == null ? void 0 : P[N]) || jt(N) : null) : null, React2.createElement("div", { "data-content": "", className: M(s == null ? void 0 : s.content, (It = t == null ? void 0 : t.classNames) == null ? void 0 : It.content) }, React2.createElement("div", { "data-title": "", className: M(s == null ? void 0 : s.title, (Mt = t == null ? void 0 : t.classNames) == null ? void 0 : Mt.title) }, typeof t.title == "function" ? t.title() : t.title), t.description ? React2.createElement("div", { "data-description": "", className: M(at, Xt, s == null ? void 0 : s.description, (Ht = t == null ? void 0 : t.classNames) == null ? void 0 : Ht.description) }, typeof t.description == "function" ? t.description() : t.description) : null), reactExports.isValidElement(t.cancel) ? t.cancel : t.cancel && tt(t.cancel) ? React2.createElement("button", { "data-button": true, "data-cancel": true, style: t.cancelButtonStyle || ft, onClick: (r) => {
    var m, c;
    tt(t.cancel) && V && ((c = (m = t.cancel).onClick) == null || c.call(m, r), $());
  }, className: M(s == null ? void 0 : s.cancelButton, (At = t == null ? void 0 : t.classNames) == null ? void 0 : At.cancelButton) }, t.cancel.label) : null, reactExports.isValidElement(t.action) ? t.action : t.action && tt(t.action) ? React2.createElement("button", { "data-button": true, "data-action": true, style: t.actionButtonStyle || l, onClick: (r) => {
    var m, c;
    tt(t.action) && ((c = (m = t.action).onClick) == null || c.call(m, r), !r.defaultPrevented && $());
  }, className: M(s == null ? void 0 : s.actionButton, (Lt = t == null ? void 0 : t.classNames) == null ? void 0 : Lt.actionButton) }, t.action.label) : null));
};
function _t() {
  if (typeof window == "undefined" || typeof document == "undefined") return "ltr";
  let n = document.documentElement.getAttribute("dir");
  return n === "auto" || !n ? window.getComputedStyle(document.documentElement).direction : n;
}
function Te(n, e) {
  let t = {};
  return [n, e].forEach((a, u) => {
    let f = u === 1, w = f ? "--mobile-offset" : "--offset", S = f ? ge : me;
    function g(i) {
      ["top", "right", "bottom", "left"].forEach((D) => {
        t[`${w}-${D}`] = typeof i == "number" ? `${i}px` : i;
      });
    }
    typeof a == "number" || typeof a == "string" ? g(a) : typeof a == "object" ? ["top", "right", "bottom", "left"].forEach((i) => {
      a[i] === void 0 ? t[`${w}-${i}`] = S : t[`${w}-${i}`] = typeof a[i] == "number" ? `${a[i]}px` : a[i];
    }) : g(S);
  }), t;
}
reactExports.forwardRef(function(e, t) {
  let { invert: a, position: u = "bottom-right", hotkey: f = ["altKey", "KeyT"], expand: w, closeButton: S, className: g, offset: i, mobileOffset: D, theme: T = "light", richColors: F, duration: et, style: ut, visibleToasts: ft = pe, toastOptions: l, dir: ot = _t(), gap: at = be, loadingIcon: X, icons: st, containerAriaLabel: pt = "Notifications", pauseWhenPageIsHidden: rt } = e, [B, s] = React2.useState([]), P = React2.useMemo(() => Array.from(new Set([u].concat(B.filter((d) => d.position).map((d) => d.position)))), [B, u]), [nt, it] = React2.useState([]), [Y, C] = React2.useState(false), [lt, J] = React2.useState(false), [W, H] = React2.useState(T !== "system" ? T : typeof window != "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), A = React2.useRef(null), mt = f.join("+").replace(/Key/g, "").replace(/Digit/g, ""), L = React2.useRef(null), z = React2.useRef(false), ct = React2.useCallback((d) => {
    s((h) => {
      var y;
      return (y = h.find((R) => R.id === d.id)) != null && y.delete || v.dismiss(d.id), h.filter(({ id: R }) => R !== d.id);
    });
  }, []);
  return React2.useEffect(() => v.subscribe((d) => {
    if (d.dismiss) {
      s((h) => h.map((y) => y.id === d.id ? { ...y, delete: true } : y));
      return;
    }
    setTimeout(() => {
      ReactDOM.flushSync(() => {
        s((h) => {
          let y = h.findIndex((R) => R.id === d.id);
          return y !== -1 ? [...h.slice(0, y), { ...h[y], ...d }, ...h.slice(y + 1)] : [d, ...h];
        });
      });
    });
  }), []), React2.useEffect(() => {
    if (T !== "system") {
      H(T);
      return;
    }
    if (T === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? H("dark") : H("light")), typeof window == "undefined") return;
    let d = window.matchMedia("(prefers-color-scheme: dark)");
    try {
      d.addEventListener("change", ({ matches: h }) => {
        H(h ? "dark" : "light");
      });
    } catch (h) {
      d.addListener(({ matches: y }) => {
        try {
          H(y ? "dark" : "light");
        } catch (R) {
          console.error(R);
        }
      });
    }
  }, [T]), React2.useEffect(() => {
    B.length <= 1 && C(false);
  }, [B]), React2.useEffect(() => {
    let d = (h) => {
      var R, j;
      f.every((p) => h[p] || h.code === p) && (C(true), (R = A.current) == null || R.focus()), h.code === "Escape" && (document.activeElement === A.current || (j = A.current) != null && j.contains(document.activeElement)) && C(false);
    };
    return document.addEventListener("keydown", d), () => document.removeEventListener("keydown", d);
  }, [f]), React2.useEffect(() => {
    if (A.current) return () => {
      L.current && (L.current.focus({ preventScroll: true }), L.current = null, z.current = false);
    };
  }, [A.current]), React2.createElement("section", { ref: t, "aria-label": `${pt} ${mt}`, tabIndex: -1, "aria-live": "polite", "aria-relevant": "additions text", "aria-atomic": "false", suppressHydrationWarning: true }, P.map((d, h) => {
    var j;
    let [y, R] = d.split("-");
    return B.length ? React2.createElement("ol", { key: d, dir: ot === "auto" ? _t() : ot, tabIndex: -1, ref: A, className: g, "data-sonner-toaster": true, "data-theme": W, "data-y-position": y, "data-lifted": Y && B.length > 1 && !w, "data-x-position": R, style: { "--front-toast-height": `${((j = nt[0]) == null ? void 0 : j.height) || 0}px`, "--width": `${he}px`, "--gap": `${at}px`, ...ut, ...Te(i, D) }, onBlur: (p) => {
      z.current && !p.currentTarget.contains(p.relatedTarget) && (z.current = false, L.current && (L.current.focus({ preventScroll: true }), L.current = null));
    }, onFocus: (p) => {
      p.target instanceof HTMLElement && p.target.dataset.dismissible === "false" || z.current || (z.current = true, L.current = p.relatedTarget);
    }, onMouseEnter: () => C(true), onMouseMove: () => C(true), onMouseLeave: () => {
      lt || C(false);
    }, onDragEnd: () => C(false), onPointerDown: (p) => {
      p.target instanceof HTMLElement && p.target.dataset.dismissible === "false" || J(true);
    }, onPointerUp: () => J(false) }, B.filter((p) => !p.position && h === 0 || p.position === d).map((p, _) => {
      var O, G;
      return React2.createElement(ve, { key: p.id, icons: st, index: _, toast: p, defaultRichColors: F, duration: (O = l == null ? void 0 : l.duration) != null ? O : et, className: l == null ? void 0 : l.className, descriptionClassName: l == null ? void 0 : l.descriptionClassName, invert: a, visibleToasts: ft, closeButton: (G = l == null ? void 0 : l.closeButton) != null ? G : S, interacting: lt, position: d, style: l == null ? void 0 : l.style, unstyled: l == null ? void 0 : l.unstyled, classNames: l == null ? void 0 : l.classNames, cancelButtonStyle: l == null ? void 0 : l.cancelButtonStyle, actionButtonStyle: l == null ? void 0 : l.actionButtonStyle, removeToast: ct, toasts: B.filter((k) => k.position == p.position), heights: nt.filter((k) => k.position == p.position), setHeights: it, expandByDefault: w, gap: at, loadingIcon: X, expanded: Y, pauseWhenPageIsHidden: rt, swipeDirections: e.swipeDirections });
    })) : null;
  }));
});
export {
  useDeleteSleepEntry as $,
  useSize as A,
  useControllableState as B,
  usePrevious as C,
  useListActivityEntries as D,
  useAddActivityEntry as E,
  useDeleteActivityEntry as F,
  useDeleteFoodEntry as G,
  useAnalyzeFoodPhoto as H,
  useQuery as I,
  useMutation as J,
  useActor as K,
  Label as L,
  createActor as M,
  useListMealPlans as N,
  useCreateMealPlan as O,
  Primitive as P,
  useUpdateMealPlan as Q,
  useDeleteMealPlan as R,
  Skeleton as S,
  useAddPeriodEntry as T,
  useDeletePeriodEntry as U,
  useListPhotoEntries as V,
  useAddPhotoEntry as W,
  useDeletePhotoEntry as X,
  useListSleepEntries as Y,
  useSleepLast30Days as Z,
  useAddSleepEntry as _,
  useJournalEntryByDate as a,
  useWeightEntries as a0,
  useDeleteWeightEntry as a1,
  useDeleteWorkoutEntry as a2,
  useListWorkoutPlans as a3,
  useCreateWorkoutPlan as a4,
  useUpdateWorkoutPlan as a5,
  useDeleteWorkoutPlan as a6,
  useSetActiveWorkoutPlan as a7,
  useUpsertProfile as a8,
  useUpsertJournalEntry as b,
  ue as c,
  usePeriodEntries as d,
  useWaterEntryByDate as e,
  useAddWaterEntry as f,
  useUpdateWaterEntry as g,
  useGetActiveWorkoutPlan as h,
  useProfile as i,
  useStreak as j,
  useFoodEntriesByDate as k,
  useWorkoutEntriesByDate as l,
  useNutritionChecklist as m,
  useWeightLast30Days as n,
  useSleepEntryByDate as o,
  useActivityEntryByDate as p,
  useAddFoodEntry as q,
  useAddWorkoutEntry as r,
  useAddWeightEntry as s,
  useUpsertNutritionChecklist as t,
  useListAchievements as u,
  createContextScope as v,
  createSlot as w,
  composeEventHandlers as x,
  dispatchDiscreteCustomEvent as y,
  useLayoutEffect2 as z
};
