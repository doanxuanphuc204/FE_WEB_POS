import { Hamburger, Logs, Pizza } from "lucide-react";
import OrderListCard from "../components/Cashier/OrderList/OrderListCard";
import Category from "../components/Cashier/Menu/Category";
import { useState } from "react";
import { ETypeOrder, type Order } from "../components/types/caschierType";
import CardMenu from "../components/Cashier/Menu/CardMenu";
import img_product from "@assets/burger.png";
const orders: Order[] = [
  {
    id: "016",
    name: "Broicad",
    itemsCount: 4,
    table: "4C",
    orderDetail: "3x Burgers 3x Orange juice",
    status: ETypeOrder.cooking,
  },
  {
    id: "017",
    name: "Broicad",
    itemsCount: 4,
    table: "4C",
    orderDetail: "3x Burgers 3x Orange juice",
    status: ETypeOrder.delivered,
  },
  {
    id: "018",
    name: "Broicad",
    itemsCount: 4,
    table: "4C",
    orderDetail: "3x Burgers 3x Orange juice",
    status: ETypeOrder.delivered,
  },
  {
    id: "019",
    name: "Broicad",
    itemsCount: 4,
    table: "4C",
    orderDetail: "3x Burgers 3x Orange juice",
    status: ETypeOrder.delivered,
  },
  {
    id: "020",
    name: "Broicad",
    itemsCount: 4,
    table: "4C",
    orderDetail: "3x Burgers 3x Orange juice",
    status: ETypeOrder.delivered,
  },
];
const menu = [
  {
    name: "All Menu",
    itemsCount: 3,
    isActive: true,
    icon: <Logs size={18} />,
  },
  {
    name: "Burger",
    itemsCount: 3,
    isActive: false,
    icon: <Hamburger size={18} />,
  },
  {
    name: "Pizza",
    itemsCount: 3,
    isActive: false,
    icon: <Pizza size={18} />,
  },
];
const cardproducts = [
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
  {
    image: img_product,
    name: "Beef Burger",
    category: "Burger",
    price: 1.5,
  },
];
export default function CashierPage() {
  const [activeCategory, setActiveCategory] = useState("All menu");
  const totalItems = menu.reduce((sum, order) => sum + order.itemsCount, 0);
  return (
    <div className="p-6">
      <h2 className="font-semibold text-lg mb-4">
        Order List ({orders.length} item)
      </h2>
      <div className="flex gap-4 flex-wrap mb-5">
        {orders.map((order) => (
          <OrderListCard key={order.id} order={order} />
        ))}
      </div>
      <h2 className="font-semibold text-lg mb-4">Menu ({totalItems} item)</h2>
      <div className="flex gap-4">
        {menu.map((menu, index) => {
          return (
            <Category
              key={index}
              name={menu.name}
              itemsCount={menu.itemsCount}
              isActive={activeCategory === menu.name}
              onClick={() => setActiveCategory(menu.name)}
              icon={menu.icon}
            />
          );
        })}
      </div>
      <div className="flex gap-4 mt-5 flex-wrap ">
        {cardproducts.map((cardproducts, index) => {
          return (
            <CardMenu
              key={index}
              name={cardproducts.name}
              price={cardproducts.price}
              image={cardproducts.image}
              category={cardproducts.category}
            />
          );
        })}
      </div>
    </div>
  );
}
