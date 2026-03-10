import { render } from "@testing-library/react";
import { test, expect } from "@jest/globals";
import ProductCard from "./ProductCard";

test("renders product title", () => {
    const product = {
        title : "Test Product",
        price : 100,
        image : ""
    };

    render(<ProductCard product = {product} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
});