#!/bin/env bash

ssh -i "awssem5pi2324.pem" ec2-user@ec2-$1.eu-north-1.compute.amazonaws.com
