import React from "react";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AlertButton from "./alert-button";
import { toast } from "sonner";

const StudentCard = () => {
  return (
    <Card className={"max-w-[320px] bg-white"}>
      <CardHeader>
        <CardTitle>Kan</CardTitle>
        <CardDescription>TA</CardDescription>
        <CardAction>
          <Badge variant="default | outline | secondary | destructive" className={"bg-pink-400 text-white"}>
            ID : 01 💗
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR155_VBVFGN8wQW3yISXxogd5ry98EQemGJg&s" alt="" className="h-72 object-cover rounded-2xl" />
      </CardContent>
      <CardFooter className={"gap-2"}>
        <Button className="w-2/3" onClick={() => toast("สินค้าได้เพิ่มไปที่ตะกร้าแล้ว")}>
          Buy
        </Button>
        <Button variant="destructive">
          <AlertButton name="Delete" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default StudentCard;
