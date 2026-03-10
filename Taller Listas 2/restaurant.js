var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var Order = /** @class */ (function () {
    function Order(id, items) {
        this.id = id;
        this.items = items;
    }
    return Order;
}());
var RestaurantSystem = /** @class */ (function () {
    function RestaurantSystem() {
        this.orders = [];
    }
    RestaurantSystem.prototype.requestOrder = function (items) {
        return __awaiter(this, void 0, void 0, function () {
            var id, order, total;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        id = this.orders.length + 1;
                        order = new Order(id, items);
                        this.orders.push(order);
                        return [4 /*yield*/, this.show("cliente", "Solicitar pedido: " + items.join(", "))];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.show("mesero", "Recoger pedido")];
                    case 3:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, this.show("cocina", "Elaborar pedido")];
                    case 5:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 6:
                        _a.sent();
                        return [4 /*yield*/, this.show("mesero", "Servir pedido")];
                    case 7:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 8:
                        _a.sent();
                        return [4 /*yield*/, this.show("cliente", "Solicitar cuenta")];
                    case 9:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 10:
                        _a.sent();
                        return [4 /*yield*/, this.show("mesero", "Pedir cuenta")];
                    case 11:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 12:
                        _a.sent();
                        return [4 /*yield*/, this.show("caja", "Calcular total")];
                    case 13:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 14:
                        _a.sent();
                        total = items.length * 10000;
                        return [4 /*yield*/, this.show("caja", "Total a pagar: $" + total)];
                    case 15:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 16:
                        _a.sent();
                        return [4 /*yield*/, this.show("cliente", "Pagar pedido")];
                    case 17:
                        _a.sent();
                        return [4 /*yield*/, this.wait()];
                    case 18:
                        _a.sent();
                        return [4 /*yield*/, this.show("cliente", "Pedido finalizado")];
                    case 19:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    RestaurantSystem.prototype.wait = function () {
        return new Promise(function (resolve) { return setTimeout(resolve, 1000); });
    };
    RestaurantSystem.prototype.show = function (section, message) {
        var panel = document.getElementById(section);
        panel.innerHTML += message + "<br>";
        panel.scrollTop = panel.scrollHeight;
        return Promise.resolve();
    };
    return RestaurantSystem;
}());
var restaurant = new RestaurantSystem();
function createOrder() {
    var input = document.getElementById("items");
    if (input.value.trim() == "")
        return;
    var items = input.value.split(",");
    restaurant.requestOrder(items);
    input.value = "";
}
;
window.createOrder = createOrder;
